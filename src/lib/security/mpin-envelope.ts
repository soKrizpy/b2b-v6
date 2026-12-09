import "server-only";

import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const ENVELOPE_VERSION = 1 as const;
const ALGORITHM = "A256GCM" as const;
const AAD_VERSION = 1 as const;
const KEY_BYTES = 32;
const NONCE_BYTES = 12;
const TAG_BYTES = 16;
const KEY_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;

export interface MpinEnvelopeV1 {
  version: 1;
  algorithm: "A256GCM";
  aadVersion: 1;
  keyId: string;
  wrappedDek: { nonce: string; ciphertext: string; tag: string };
  data: { nonce: string; ciphertext: string; tag: string };
}

export interface MpinKeyring {
  activeKeyId: string;
  keys: Readonly<Record<string, Buffer>>;
}

export interface MpinKeyringEnvironment {
  MPIN_KEK_KEYRING?: string;
  MPIN_KEK_ACTIVE_KEY_ID?: string;
}

function aad(purpose: "dek" | "mpin", studentId: string): Buffer {
  if (!studentId || studentId.trim() !== studentId) {
    throw new Error("A valid student identifier is required.");
  }
  return Buffer.from(`bits2bytes:student-mpin:v${AAD_VERSION}:${purpose}:${studentId}`, "utf8");
}

function toBase64(value: Buffer): string {
  return value.toString("base64");
}

function fromBase64(value: string, expectedLength?: number): Buffer {
  if (typeof value !== "string" || !value ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new Error("Invalid encrypted MPIN payload.");
  }
  const decoded = Buffer.from(value, "base64");
  if (decoded.toString("base64") !== value ||
      (expectedLength !== undefined && decoded.length !== expectedLength)) {
    throw new Error("Invalid encrypted MPIN payload.");
  }
  return decoded;
}

function encryptAesGcm(key: Buffer, plaintext: Buffer, associatedData: Buffer) {
  const nonce = randomBytes(NONCE_BYTES);
  const cipher = createCipheriv("aes-256-gcm", key, nonce, { authTagLength: TAG_BYTES });
  cipher.setAAD(associatedData);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  return { nonce: toBase64(nonce), ciphertext: toBase64(ciphertext), tag: toBase64(cipher.getAuthTag()) };
}

function decryptAesGcm(
  key: Buffer,
  payload: { nonce: string; ciphertext: string; tag: string },
  associatedData: Buffer,
): Buffer {
  if (!payload || typeof payload !== "object") throw new Error("Invalid encrypted MPIN payload.");
  const nonce = fromBase64(payload.nonce, NONCE_BYTES);
  const ciphertext = fromBase64(payload.ciphertext);
  const tag = fromBase64(payload.tag, TAG_BYTES);
  const decipher = createDecipheriv("aes-256-gcm", key, nonce, { authTagLength: TAG_BYTES });
  decipher.setAAD(associatedData);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}

function getKey(keyring: MpinKeyring, keyId: string): Buffer {
  if (!KEY_ID_PATTERN.test(keyId) || !Object.hasOwn(keyring.keys, keyId)) {
    throw new Error("MPIN encryption key unavailable.");
  }
  const key = keyring.keys[keyId];
  if (!Buffer.isBuffer(key) || key.length !== KEY_BYTES) {
    throw new Error("MPIN encryption key unavailable.");
  }
  return key;
}

export function loadMpinKeyring(env: MpinKeyringEnvironment = process.env as MpinKeyringEnvironment): MpinKeyring {
  const serialized = env.MPIN_KEK_KEYRING;
  const activeKeyId = env.MPIN_KEK_ACTIVE_KEY_ID;
  if (!serialized || !activeKeyId || !KEY_ID_PATTERN.test(activeKeyId)) {
    throw new Error("MPIN encryption is not configured.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    throw new Error("MPIN encryption keyring configuration is invalid.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("MPIN encryption keyring configuration is invalid.");
  }

  const keys: Record<string, Buffer> = Object.create(null) as Record<string, Buffer>;
  for (const [keyId, encoded] of Object.entries(parsed)) {
    if (!KEY_ID_PATTERN.test(keyId) || typeof encoded !== "string") {
      throw new Error("MPIN encryption keyring configuration is invalid.");
    }
    keys[keyId] = fromBase64(encoded, KEY_BYTES);
  }
  if (!Object.hasOwn(keys, activeKeyId)) {
    throw new Error("Active MPIN encryption key is missing from keyring.");
  }
  return { activeKeyId, keys };
}

export function encryptStudentMpin(input: {
  studentId: string;
  mpin: string;
  keyring: MpinKeyring;
}): MpinEnvelopeV1 {
  const { studentId, mpin, keyring } = input;
  if (!/^\d{6}$/.test(mpin)) throw new Error("MPIN must contain exactly six digits.");
  const dek = randomBytes(KEY_BYTES);
  const kek = getKey(keyring, keyring.activeKeyId);
  const wrappedDek = encryptAesGcm(kek, dek, aad("dek", studentId));
  const data = encryptAesGcm(dek, Buffer.from(mpin, "utf8"), aad("mpin", studentId));
  return { version: ENVELOPE_VERSION, algorithm: ALGORITHM, aadVersion: AAD_VERSION, keyId: keyring.activeKeyId, wrappedDek, data };
}

function validateEnvelope(value: MpinEnvelopeV1): void {
  if (!value || typeof value !== "object" || value.version !== ENVELOPE_VERSION ||
      value.algorithm !== ALGORITHM || value.aadVersion !== AAD_VERSION ||
      typeof value.keyId !== "string" || !KEY_ID_PATTERN.test(value.keyId) ||
      !value.wrappedDek || typeof value.wrappedDek !== "object" ||
      !value.data || typeof value.data !== "object") {
    throw new Error("Unsupported or invalid MPIN ciphertext version.");
  }
}

function unwrapDek(envelope: MpinEnvelopeV1, studentId: string, keyring: MpinKeyring): Buffer {
  validateEnvelope(envelope);
  return decryptAesGcm(getKey(keyring, envelope.keyId), envelope.wrappedDek, aad("dek", studentId));
}

export function decryptStudentMpin(input: {
  studentId: string;
  envelope: MpinEnvelopeV1;
  keyring: MpinKeyring;
}): string {
  const dek = unwrapDek(input.envelope, input.studentId, input.keyring);
  if (dek.length !== KEY_BYTES) throw new Error("Invalid encrypted MPIN payload.");
  const plaintext = decryptAesGcm(dek, input.envelope.data, aad("mpin", input.studentId)).toString("utf8");
  if (!/^\d{6}$/.test(plaintext)) throw new Error("Decrypted MPIN payload is invalid.");
  return plaintext;
}

/** Rewraps the per-record DEK with the active KEK; MPIN ciphertext remains unchanged. */
export function rewrapStudentMpinDek(input: {
  studentId: string;
  envelope: MpinEnvelopeV1;
  keyring: MpinKeyring;
}): MpinEnvelopeV1 {
  const { studentId, envelope, keyring } = input;
  const dek = unwrapDek(envelope, studentId, keyring);
  if (dek.length !== KEY_BYTES) throw new Error("Invalid encrypted MPIN payload.");
  return {
    ...envelope,
    keyId: keyring.activeKeyId,
    wrappedDek: encryptAesGcm(getKey(keyring, keyring.activeKeyId), dek, aad("dek", studentId)),
  };
}

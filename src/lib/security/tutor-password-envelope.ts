import "server-only";

import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { loadMpinKeyring, type MpinKeyring } from "@/lib/security/mpin-envelope";

export interface TutorPasswordEnvelopeV1 {
  version: 1;
  algorithm: "A256GCM";
  aadVersion: 1;
  keyId: string;
  wrappedDek: { nonce: string; ciphertext: string; tag: string };
  data: { nonce: string; ciphertext: string; tag: string };
}
const nonceBytes = 12;
const tagBytes = 16;
const keyBytes = 32;
const aad = (purpose: "dek" | "password", tutorId: string) =>
  Buffer.from(`bits2bytes:tutor-password:v1:${purpose}:${tutorId}`, "utf8");
function encrypt(key: Buffer, plaintext: Buffer, associatedData: Buffer) {
  const nonce = randomBytes(nonceBytes);
  const cipher = createCipheriv("aes-256-gcm", key, nonce, { authTagLength: tagBytes });
  cipher.setAAD(associatedData);
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  return { nonce: nonce.toString("base64"), ciphertext: ciphertext.toString("base64"), tag: cipher.getAuthTag().toString("base64") };
}
function decode(value: string, length?: number) {
  if (typeof value !== "string" || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) throw new Error("Invalid password envelope.");
  const result = Buffer.from(value, "base64");
  if (result.toString("base64") !== value || (length !== undefined && result.length !== length)) throw new Error("Invalid password envelope.");
  return result;
}
function decrypt(key: Buffer, payload: {nonce:string;ciphertext:string;tag:string}, associatedData: Buffer) {
  const decipher = createDecipheriv("aes-256-gcm", key, decode(payload.nonce, nonceBytes), { authTagLength: tagBytes });
  decipher.setAAD(associatedData);
  decipher.setAuthTag(decode(payload.tag, tagBytes));
  return Buffer.concat([decipher.update(decode(payload.ciphertext)), decipher.final()]);
}
function getKey(keyring: MpinKeyring, keyId: string) {
  const key = keyring.keys[keyId];
  if (!key || !Buffer.isBuffer(key) || key.length !== keyBytes) throw new Error("Encryption key unavailable.");
  return key;
}
export function encryptTutorPassword(input:{tutorId:string;password:string;keyring?:MpinKeyring}) {
  if (!input.tutorId || input.tutorId.trim() !== input.tutorId || input.password.length < 12 || input.password.length > 128) throw new Error("Invalid Tutor password.");
  const keyring = input.keyring ?? loadMpinKeyring();
  const dek = randomBytes(keyBytes);
  const wrappedDek = encrypt(getKey(keyring,keyring.activeKeyId),dek,aad("dek",input.tutorId));
  const data = encrypt(dek,Buffer.from(input.password,"utf8"),aad("password",input.tutorId));
  return {version:1 as const,algorithm:"A256GCM" as const,aadVersion:1 as const,keyId:keyring.activeKeyId,wrappedDek,data};
}
export function decryptTutorPassword(input:{tutorId:string;envelope:TutorPasswordEnvelopeV1;keyring?:MpinKeyring}) {
  const keyring = input.keyring ?? loadMpinKeyring();
  const e = input.envelope;
  if (!e || e.version !== 1 || e.algorithm !== "A256GCM" || e.aadVersion !== 1 || !e.keyId || !e.wrappedDek || !e.data) throw new Error("Unsupported password envelope.");
  const dek = decrypt(getKey(keyring,e.keyId),e.wrappedDek,aad("dek",input.tutorId));
  if (dek.length !== keyBytes) throw new Error("Invalid password envelope.");
  const password = decrypt(dek,e.data,aad("password",input.tutorId)).toString("utf8");
  if (password.length < 12 || password.length > 128) throw new Error("Invalid decrypted password.");
  return password;
}

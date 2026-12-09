#!/usr/bin/env node
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FORMAT = "bits2bytes-mpin-keyring-backup";
const VERSION = 1;
const ALGORITHM = "AES-256-GCM";
const KEY_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
const AAD = Buffer.from("bits2bytes:mpin-keyring-backup:v1", "utf8");

function decodeBase64(value, expectedLength, label) {
  if (typeof value !== "string" ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new Error(`Invalid ${label} encoding.`);
  }
  const decoded = Buffer.from(value, "base64");
  if (decoded.toString("base64") !== value || decoded.length !== expectedLength) {
    throw new Error(`Invalid ${label} length or encoding.`);
  }
  return decoded;
}

function validateKeyring(serialized, activeKeyId) {
  if (typeof serialized !== "string" || !serialized ||
      typeof activeKeyId !== "string" || !KEY_ID_PATTERN.test(activeKeyId)) {
    throw new Error("MPIN keyring configuration is incomplete.");
  }
  let parsed;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    throw new Error("MPIN keyring JSON is invalid.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("MPIN keyring must be a JSON object.");
  }
  const ids = Object.keys(parsed);
  if (!ids.length || !Object.hasOwn(parsed, activeKeyId)) {
    throw new Error("Active MPIN key ID is not present in keyring.");
  }
  for (const [id, encoded] of Object.entries(parsed)) {
    if (!KEY_ID_PATTERN.test(id)) throw new Error("MPIN key ID is invalid.");
    decodeBase64(encoded, 32, "KEK");
  }
  return JSON.stringify(parsed);
}

function recoveryKeyFromBase64(value) {
  return decodeBase64(value, 32, "backup recovery key");
}

function assertRecoveryKeyIsIndependent(keyringJson, recoveryKeyBase64) {
  const keys = JSON.parse(keyringJson);
  if (Object.values(keys).includes(recoveryKeyBase64)) {
    throw new Error("Backup recovery key must be different from every KEK.");
  }
}

export function createEncryptedBackup({
  keyringJson,
  activeKeyId,
  recoveryKeyBase64,
  createdAt = new Date().toISOString(),
}) {
  const normalizedKeyring = validateKeyring(keyringJson, activeKeyId);
  assertRecoveryKeyIsIndependent(normalizedKeyring, recoveryKeyBase64);
  const recoveryKey = recoveryKeyFromBase64(recoveryKeyBase64);
  let plaintext;
  try {
    const nonce = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", recoveryKey, nonce, { authTagLength: 16 });
    cipher.setAAD(AAD);
    plaintext = Buffer.from(JSON.stringify({
      activeKeyId,
      keyringJson: normalizedKeyring,
    }), "utf8");
    const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
    const tag = cipher.getAuthTag();
    return {
      format: FORMAT,
      version: VERSION,
      algorithm: ALGORITHM,
      createdAt,
      nonce: nonce.toString("base64"),
      ciphertext: ciphertext.toString("base64"),
      tag: tag.toString("base64"),
    };
  } finally {
    plaintext?.fill(0);
    recoveryKey.fill(0);
  }
}

export function restoreEncryptedBackup({ backup, recoveryKeyBase64 }) {
  if (!backup || typeof backup !== "object" ||
      backup.format !== FORMAT || backup.version !== VERSION ||
      backup.algorithm !== ALGORITHM ||
      typeof backup.createdAt !== "string") {
    throw new Error("Unsupported MPIN key backup format.");
  }
  const recoveryKey = recoveryKeyFromBase64(recoveryKeyBase64);
  let plaintext;
  try {
    const nonce = decodeBase64(backup.nonce, 12, "backup nonce");
    const ciphertext = decodeBase64(
      backup.ciphertext,
      Buffer.from(backup.ciphertext, "base64").length,
      "backup ciphertext",
    );
    const tag = decodeBase64(backup.tag, 16, "backup authentication tag");
    const decipher = createDecipheriv("aes-256-gcm", recoveryKey, nonce, { authTagLength: 16 });
    decipher.setAAD(AAD);
    decipher.setAuthTag(tag);
    plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    const restored = JSON.parse(plaintext.toString("utf8"));
    const keyringJson = validateKeyring(restored?.keyringJson, restored?.activeKeyId);
    assertRecoveryKeyIsIndependent(keyringJson, recoveryKeyBase64);
    return { activeKeyId: restored.activeKeyId, keyringJson };
  } finally {
    plaintext?.fill(0);
    recoveryKey.fill(0);
  }
}

async function main(argv) {
  const [command, inputPath, outputPath] = argv;
  if (command === "create") {
    if (!inputPath) throw new Error("Usage: mpin-key-backup.mjs create <encrypted-backup-output.json>");
    const backup = createEncryptedBackup({
      keyringJson: process.env.MPIN_KEK_KEYRING,
      activeKeyId: process.env.MPIN_KEK_ACTIVE_KEY_ID,
      recoveryKeyBase64: process.env.MPIN_BACKUP_RECOVERY_KEY,
    });
    await writeFile(inputPath, JSON.stringify(backup, null, 2) + "\n", {
      encoding: "utf8", mode: 0o600, flag: "wx",
    });
    process.stdout.write("Encrypted MPIN key backup created. Recovery key was not written to the backup.\n");
    return;
  }

  if (command === "verify") {
    if (!inputPath) throw new Error("Usage: mpin-key-backup.mjs verify <encrypted-backup.json>");
    const backup = JSON.parse(await readFile(inputPath, "utf8"));
    const restored = restoreEncryptedBackup({
      backup,
      recoveryKeyBase64: process.env.MPIN_BACKUP_RECOVERY_KEY,
    });
    process.stdout.write(`Backup authenticated and valid; active key ID: ${restored.activeKeyId}. No key material printed.\n`);
    return;
  }

  if (command === "restore") {
    if (!inputPath || !outputPath) {
      throw new Error("Usage: mpin-key-backup.mjs restore <encrypted-backup.json> <private-output.json>");
    }
    const backup = JSON.parse(await readFile(inputPath, "utf8"));
    const restored = restoreEncryptedBackup({
      backup,
      recoveryKeyBase64: process.env.MPIN_BACKUP_RECOVERY_KEY,
    });
    const output = {
      MPIN_KEK_ACTIVE_KEY_ID: restored.activeKeyId,
      MPIN_KEK_KEYRING: restored.keyringJson,
    };
    await writeFile(outputPath, JSON.stringify(output, null, 2) + "\n", {
      encoding: "utf8", mode: 0o600, flag: "wx",
    });
    process.stdout.write("Keyring restored to a private file. Protect it and remove it after secure reconfiguration.\n");
    return;
  }

  throw new Error("Usage: mpin-key-backup.mjs <create|verify|restore> ...");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : "MPIN backup operation failed."}\n`);
    process.exitCode = 1;
  });
}

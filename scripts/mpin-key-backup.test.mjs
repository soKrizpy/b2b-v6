import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createEncryptedBackup, restoreEncryptedBackup } from "./mpin-key-backup.mjs";

const base64 = (value) => value.toString("base64");

function fixture() {
  const kek = randomBytes(32);
  const recoveryKey = randomBytes(32);
  return {
    kek,
    recoveryKey,
    keyringJson: JSON.stringify({ "k2026-main": base64(kek), "k2026-old": base64(randomBytes(32)) }),
    activeKeyId: "k2026-main",
    recoveryKeyBase64: base64(recoveryKey),
  };
}

describe("MPIN encrypted key backup", () => {
  it("round-trips the keyring using a separate 256-bit recovery key", () => {
    const source = fixture();
    const backup = createEncryptedBackup({
      keyringJson: source.keyringJson,
      activeKeyId: source.activeKeyId,
      recoveryKeyBase64: source.recoveryKeyBase64,
      createdAt: "2026-12-01T00:00:00.000Z",
    });

    expect(backup).toMatchObject({
      format: "bits2bytes-mpin-keyring-backup",
      version: 1,
      algorithm: "AES-256-GCM",
      createdAt: "2026-12-01T00:00:00.000Z",
    });
    expect(JSON.stringify(backup)).not.toContain(source.kek.toString("base64"));
    expect(JSON.stringify(backup)).not.toContain(source.recoveryKeyBase64);

    const restored = restoreEncryptedBackup({
      backup,
      recoveryKeyBase64: source.recoveryKeyBase64,
    });
    expect(restored).toEqual({
      activeKeyId: source.activeKeyId,
      keyringJson: JSON.stringify(JSON.parse(source.keyringJson)),
    });
  });

  it("rejects a backup modified after encryption", () => {
    const source = fixture();
    const backup = createEncryptedBackup(source);
    const tampered = {
      ...backup,
      ciphertext: base64(randomBytes(Buffer.from(backup.ciphertext, "base64").length)),
    };
    expect(() => restoreEncryptedBackup({
      backup: tampered,
      recoveryKeyBase64: source.recoveryKeyBase64,
    })).toThrow();
  });

  it("rejects an incorrect recovery key", () => {
    const source = fixture();
    const backup = createEncryptedBackup(source);
    expect(() => restoreEncryptedBackup({
      backup,
      recoveryKeyBase64: base64(randomBytes(32)),
    })).toThrow();
  });

  it("rejects malformed keyrings and missing active key IDs", () => {
    const source = fixture();
    expect(() => createEncryptedBackup({
      ...source,
      keyringJson: JSON.stringify({ broken: "not-base64" }),
    })).toThrow();
    expect(() => createEncryptedBackup({
      ...source,
      activeKeyId: "missing-key",
    })).toThrow();
  });

  it("rejects using a KEK as its own recovery key", () => {
    const source = fixture();
    expect(() => createEncryptedBackup({
      ...source,
      recoveryKeyBase64: source.kek.toString("base64"),
    })).toThrow("Backup recovery key must be different from every KEK.");
  });

  it("rejects unsupported backup versions", () => {
    const source = fixture();
    const backup = createEncryptedBackup(source);
    expect(() => restoreEncryptedBackup({
      backup: { ...backup, version: 2 },
      recoveryKeyBase64: source.recoveryKeyBase64,
    })).toThrow("Unsupported MPIN key backup format.");
  });
});

import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  decryptStudentMpin,
  encryptStudentMpin,
  loadMpinKeyring,
  rewrapStudentMpinDek,
  type MpinKeyring,
} from "./mpin-envelope";

const original: MpinKeyring = { activeKeyId: "k1", keys: { k1: randomBytes(32) } };
const rotated: MpinKeyring = { activeKeyId: "k2", keys: { k1: original.keys.k1, k2: randomBytes(32) } };

describe("MPIN envelope encryption", () => {
  it("round-trips an encrypted six-digit MPIN without storing plaintext", () => {
    const envelope = encryptStudentMpin({ studentId: "student-1", mpin: "042781", keyring: original });
    expect(JSON.stringify(envelope)).not.toContain("042781");
    expect(decryptStudentMpin({ studentId: "student-1", envelope, keyring: original })).toBe("042781");
  });

  it("binds encrypted data to the student identifier", () => {
    const envelope = encryptStudentMpin({ studentId: "student-1", mpin: "123456", keyring: original });
    expect(() => decryptStudentMpin({ studentId: "student-2", envelope, keyring: original })).toThrow();
  });

  it("rejects MPIN values that are not exactly six digits", () => {
    expect(() => encryptStudentMpin({ studentId: "student-1", mpin: "12345", keyring: original })).toThrow();
    expect(() => encryptStudentMpin({ studentId: "student-1", mpin: "12a456", keyring: original })).toThrow();
  });

  it("rewraps the DEK during KEK rotation without changing MPIN ciphertext", () => {
    const envelope = encryptStudentMpin({ studentId: "student-1", mpin: "654321", keyring: original });
    const next = rewrapStudentMpinDek({ studentId: "student-1", envelope, keyring: rotated });
    expect(next.keyId).toBe("k2");
    expect(next.data).toEqual(envelope.data);
    expect(decryptStudentMpin({ studentId: "student-1", envelope: next, keyring: rotated })).toBe("654321");
  });

  it("rejects tampered ciphertext", () => {
    const envelope = encryptStudentMpin({ studentId: "student-1", mpin: "654321", keyring: original });
    const tampered = { ...envelope, data: { ...envelope.data, ciphertext: Buffer.from("tampered").toString("base64") } };
    expect(() => decryptStudentMpin({ studentId: "student-1", envelope: tampered, keyring: original })).toThrow();
  });

  it("loads a valid server keyring and supports retained old keys", () => {
    const keyring = loadMpinKeyring({
      MPIN_KEK_KEYRING: JSON.stringify({ k1: original.keys.k1.toString("base64"), k2: rotated.keys.k2.toString("base64") }),
      MPIN_KEK_ACTIVE_KEY_ID: "k2",
    });
    expect(keyring.activeKeyId).toBe("k2");
    expect(decryptStudentMpin({
      studentId: "student-1",
      envelope: encryptStudentMpin({ studentId: "student-1", mpin: "987654", keyring: rotated }),
      keyring,
    })).toBe("987654");
  });

  it("rejects malformed key IDs and prototype property names", () => {
    expect(() => loadMpinKeyring({
      MPIN_KEK_KEYRING: `{"__proto__":"${randomBytes(32).toString("base64")}" }`,
      MPIN_KEK_ACTIVE_KEY_ID: "__proto__",
    })).toThrow();
    expect(() => loadMpinKeyring({
      MPIN_KEK_KEYRING: JSON.stringify({ "bad key": randomBytes(32).toString("base64") }),
      MPIN_KEK_ACTIVE_KEY_ID: "bad key",
    })).toThrow();
  });

  it("rejects malformed envelope metadata before decryption", () => {
    const envelope = encryptStudentMpin({ studentId: "student-1", mpin: "654321", keyring: original });
    const malformed = { ...envelope, keyId: "__proto__" } as typeof envelope;
    expect(() => decryptStudentMpin({ studentId: "student-1", envelope: malformed, keyring: original })).toThrow();
  });
});

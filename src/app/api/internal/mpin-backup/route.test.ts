import { afterEach, describe, expect, it } from "vitest";
import { POST } from "./route";

const keyringKey = Buffer.alloc(32, 0x11).toString("base64");
const recoveryKey = Buffer.alloc(32, 0x22).toString("base64");

function configurePreview() {
  process.env.VERCEL_ENV = "preview";
  process.env.MPIN_BACKUP_RECOVERY_KEY = recoveryKey;
  process.env.MPIN_KEK_ACTIVE_KEY_ID = "k-test";
  process.env.MPIN_KEK_KEYRING = JSON.stringify({ "k-test": keyringKey });
}

afterEach(() => {
  delete process.env.VERCEL_ENV;
  delete process.env.MPIN_BACKUP_RECOVERY_KEY;
  delete process.env.MPIN_KEK_ACTIVE_KEY_ID;
  delete process.env.MPIN_KEK_KEYRING;
});

describe("temporary Preview MPIN backup endpoint", () => {
  it("is unavailable outside Preview", async () => {
    process.env.VERCEL_ENV = "production";
    const response = await POST(new Request("https://example.test/api/internal/mpin-backup", {
      method: "POST",
      headers: { "content-length": "0" },
    }));
    expect(response.status).toBe(404);
  });

  it("rejects a missing or incorrect recovery key", async () => {
    configurePreview();
    const response = await POST(new Request("https://example.test/api/internal/mpin-backup", {
      method: "POST",
      headers: { authorization: "Bearer incorrect", "content-length": "0" },
    }));
    expect(response.status).toBe(401);
  });

  it("returns only a verified encrypted backup to the matching recovery key", async () => {
    configurePreview();
    const response = await POST(new Request("https://example.test/api/internal/mpin-backup", {
      method: "POST",
      headers: { authorization: `Bearer ${recoveryKey}`, "content-length": "0" },
    }));
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verified).toBe(true);
    expect(body.backup).toMatchObject({
      format: "bits2bytes-mpin-keyring-backup",
      version: 1,
      algorithm: "AES-256-GCM",
    });
    expect(JSON.stringify(body)).not.toContain(keyringKey);
    expect(body).not.toHaveProperty("keyring");
    expect(body).not.toHaveProperty("keyringJson");
  });

  it("rejects request bodies", async () => {
    configurePreview();
    const response = await POST(new Request("https://example.test/api/internal/mpin-backup", {
      method: "POST",
      headers: {
        authorization: `Bearer ${recoveryKey}`,
        "content-length": "1",
      },
    }));
    expect(response.status).toBe(400);
  });
});

import { timingSafeEqual } from "node:crypto";
import {
  createEncryptedBackup,
  restoreEncryptedBackup,
} from "@/../scripts/mpin-key-backup.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

function response(status: number, body: Record<string, unknown>) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      Pragma: "no-cache",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left, "utf8");
  const b = Buffer.from(right, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV !== "preview") {
    return response(404, { error: "Not found." });
  }

  const configuredRecoveryKey = process.env.MPIN_BACKUP_RECOVERY_KEY;
  const suppliedAuthorization = request.headers.get("authorization") ?? "";
  const suppliedRecoveryKey = suppliedAuthorization.startsWith("Bearer ")
    ? suppliedAuthorization.slice(7)
    : "";

  if (
    !configuredRecoveryKey ||
    !suppliedRecoveryKey ||
    !safeEqual(suppliedRecoveryKey, configuredRecoveryKey)
  ) {
    return response(401, { error: "Unauthorized." });
  }

  if (Number(request.headers.get("content-length") ?? "0") !== 0) {
    return response(400, { error: "Request body must be empty." });
  }

  try {
    const backup = createEncryptedBackup({
      keyringJson: process.env.MPIN_KEK_KEYRING,
      activeKeyId: process.env.MPIN_KEK_ACTIVE_KEY_ID,
      recoveryKeyBase64: configuredRecoveryKey,
    });

    // Verify a complete authenticated restore in memory before any ciphertext
    // leaves this server. Never return or log the plaintext keyring.
    const restored = restoreEncryptedBackup({
      backup,
      recoveryKeyBase64: configuredRecoveryKey,
    });
    const expected = JSON.stringify(JSON.parse(process.env.MPIN_KEK_KEYRING ?? ""));
    if (
      restored.activeKeyId !== process.env.MPIN_KEK_ACTIVE_KEY_ID ||
      restored.keyringJson !== expected
    ) {
      throw new Error("Backup restore verification failed.");
    }

    const tampered = {
      ...backup,
      ciphertext:
        (backup.ciphertext[0] === "A" ? "B" : "A") + backup.ciphertext.slice(1),
    };
    let tamperRejected = false;
    try {
      restoreEncryptedBackup({
        backup: tampered,
        recoveryKeyBase64: configuredRecoveryKey,
      });
    } catch {
      tamperRejected = true;
    }
    if (!tamperRejected) throw new Error("Tamper rejection verification failed.");

    return response(200, { backup, verified: true });
  } catch {
    return response(503, { error: "Encrypted MPIN backup could not be created or verified." });
  }
}

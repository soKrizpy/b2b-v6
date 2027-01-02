"use client";

import { fetchWithAdminSessionRecovery } from "@/lib/auth/admin-session-fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InvoiceActions({
  invoiceId,
  status,
  reportPublished,
}: {
  invoiceId: string;
  status: string | null;
  reportPublished: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"share" | "paid" | "revoke" | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<"revoke" | "paid" | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const isAlreadyIssued = status === "sent" || status === "paid";

  async function share() {
    setPendingConfirm(null);
    setBusy("share");
    setMessage("");
    setError("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/billing/share", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
      });
      const payload = (await response.json()) as { success?: boolean; url?: string; error?: string };
      if (!response.ok || !payload.success || !payload.url) {
        setError(payload.error || "Link belum dapat dibuat.");
        return;
      }
      setShareUrl(payload.url);
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(payload.url);
          copied = true;
        }
      } catch {
        copied = false;
      }
      setMessage(
        copied
          ? isAlreadyIssued
            ? "Link baru berhasil diterbitkan dan disalin. Link lama tidak lagi berlaku."
            : "Link Laporan Progres + Invoice berhasil diterbitkan dan disalin."
          : isAlreadyIssued
            ? "Link baru berhasil diterbitkan (link lama tidak lagi berlaku). Salin tautan dari kotak di bawah."
            : "Link berhasil diterbitkan. Salin tautan dari kotak di bawah."
      );
      router.refresh();
    } catch {
      setError("Link belum dapat diterbitkan. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(null);
    }
  }

  async function confirmRevoke() {
    setBusy("revoke");
    setMessage("");
    setError("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/billing/revoke", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
      });
      const payload = (await response.json()) as { success?: boolean; revoked?: boolean; error?: string };
      if (!response.ok || !payload.success) {
        setError(payload.error || "Link belum dapat dicabut.");
        return;
      }
      setPendingConfirm(null);
      setShareUrl(null);
      setMessage(payload.revoked ? "Link berhasil dicabut." : "Tidak ada link aktif untuk invoice ini.");
      router.refresh();
    } catch {
      setError("Link belum dapat dicabut. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(null);
    }
  }

  async function confirmMarkPaid() {
    setBusy("paid");
    setMessage("");
    setError("");
    try {
      const response = await fetchWithAdminSessionRecovery("/api/admin/operations/billing/paid", {
        method: "POST",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId }),
      });
      const payload = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !payload.success) {
        setError(payload.error || "Status belum dapat diperbarui.");
        return;
      }
      setPendingConfirm(null);
      setMessage("Invoice berhasil ditandai Lunas.");
      router.refresh();
    } catch {
      setError("Status belum dapat diperbarui. Periksa koneksi lalu coba lagi.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div style={{ marginTop: 14 }}>
      <div className="admin-operations-actions">
        <button
          type="button"
          className="mpin-button mpin-button-secondary"
          disabled={busy !== null || !reportPublished}
          title={
            !reportPublished
              ? "Publikasikan Laporan Progres terlebih dahulu"
              : isAlreadyIssued
                ? "Terbitkan link baru dan nonaktifkan link lama"
                : "Terbitkan dan salin tautan untuk WhatsApp"
          }
          onClick={() => void share()}
        >
          {busy === "share"
            ? "Menyiapkan..."
            : !reportPublished
              ? "Report belum dipublikasikan"
              : isAlreadyIssued
                ? "Terbitkan Ulang Link"
                : "Terbitkan & Salin Link"}
        </button>
        {status === "sent" ? (
          <button
            type="button"
            className="mpin-button"
            disabled={busy !== null}
            onClick={() => {
              setError("");
              setMessage("");
              setPendingConfirm("paid");
            }}
          >
            {busy === "paid" ? "Memproses..." : "Tandai Lunas"}
          </button>
        ) : null}
        {status === "sent" || status === "paid" ? (
          <button
            type="button"
            className="mpin-button mpin-button-secondary"
            disabled={busy !== null}
            onClick={() => {
              setError("");
              setMessage("");
              setPendingConfirm("revoke");
            }}
          >
            {busy === "revoke" ? "Mencabut..." : "Cabut Link"}
          </button>
        ) : null}
      </div>
      {shareUrl ? (
        <div style={{ marginTop: 10 }}>
          <label style={{ display: "grid", gap: 4, fontSize: 13 }}>
            <span>Tautan aktif untuk orang tua (berlaku 30 hari):</span>
            <input
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(event) => event.currentTarget.select()}
              style={{ width: "100%", padding: "8px 10px", border: "1px solid var(--border, #d1d5db)", borderRadius: 8 }}
            />
          </label>
        </div>
      ) : null}

      {pendingConfirm === "revoke" ? (
        <div className="mpin-warning" role="alertdialog" aria-label="Konfirmasi cabut link invoice" style={{ marginTop: 10 }}>
          <p style={{ margin: "0 0 8px" }}>
            Cabut link Progress Report + Invoice? Tindakan ini tidak dapat dibatalkan dan link lama langsung tidak bisa dibuka.
          </p>
          <div className="admin-operations-actions">
            <button type="button" className="mpin-button" disabled={busy !== null} onClick={() => void confirmRevoke()}>
              {busy === "revoke" ? "Mencabut..." : "Ya, Cabut Link"}
            </button>
            <button type="button" className="mpin-button mpin-button-secondary" disabled={busy !== null} onClick={() => setPendingConfirm(null)}>
              Batal
            </button>
          </div>
        </div>
      ) : null}

      {pendingConfirm === "paid" ? (
        <div className="mpin-warning" role="alertdialog" aria-label="Konfirmasi tandai invoice lunas" style={{ marginTop: 10 }}>
          <p style={{ margin: "0 0 8px" }}>
            Konfirmasi pembayaran sudah diterima melalui WhatsApp dan tandai invoice ini Lunas?
          </p>
          <div className="admin-operations-actions">
            <button type="button" className="mpin-button" disabled={busy !== null} onClick={() => void confirmMarkPaid()}>
              {busy === "paid" ? "Memproses..." : "Ya, Tandai Lunas"}
            </button>
            <button type="button" className="mpin-button mpin-button-secondary" disabled={busy !== null} onClick={() => setPendingConfirm(null)}>
              Batal
            </button>
          </div>
        </div>
      ) : null}

      {error ? <p className="mpin-error" role="alert" style={{ marginTop: 10 }}>{error}</p> : null}
      {message ? <p className="mpin-message" role="status" style={{ marginTop: 10 }}>{message}</p> : null}
    </div>
  );
}

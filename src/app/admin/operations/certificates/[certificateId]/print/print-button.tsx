"use client";

import { useState } from "react";

type PrintCertificateButtonProps = {
  certificateNumber: string;
  tier?: string;
};

async function waitForCertificateAssets(sheet: HTMLElement) {
  if (document.fonts?.ready) await document.fonts.ready;

  const images = Array.from(sheet.querySelectorAll("img"));
  await Promise.all(images.map(async (image) => {
    if (!image.complete) {
      await new Promise<void>((resolve, reject) => {
        image.addEventListener("load", () => resolve(), { once: true });
        image.addEventListener("error", () => reject(new Error("Gambar sertifikat gagal dimuat.")), { once: true });
      });
    }
    if (!image.naturalWidth) throw new Error("Salah satu gambar sertifikat belum siap.");
    if (typeof image.decode === "function") await image.decode();
  }));
}

export default function PrintCertificateButton({ certificateNumber, tier }: PrintCertificateButtonProps) {
  const [isPreparing, setIsPreparing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function downloadPng() {
    if (isPreparing) return;
    setIsPreparing(true);
    setError(null);

    try {
      const sheet = document.querySelector<HTMLElement>('[data-testid="certificate-sheet"]');
      if (!sheet) throw new Error("Lembaran sertifikat tidak ditemukan.");

      await waitForCertificateAssets(sheet);
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(sheet, {
        pixelRatio: 3,
        backgroundColor: "#ffffff",
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = `${certificateNumber}${tier ? `-${tier}` : ""}.png`;
      link.href = dataUrl;
      link.click();
    } catch (cause) {
      console.error("Certificate PNG export failed", cause);
      setError("PNG sertifikat belum berhasil dibuat. Periksa koneksi gambar lalu coba lagi.");
    } finally {
      setIsPreparing(false);
    }
  }

  return (
    <div className="certificate-download-control">
      <button type="button" className="no-print mpin-button" onClick={downloadPng} disabled={isPreparing}>
        {isPreparing ? "Menyiapkan PNG..." : "Unduh PNG"}
      </button>
      {error ? <p role="alert" className="no-print">{error}</p> : null}
    </div>
  );
}

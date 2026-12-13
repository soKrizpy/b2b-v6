"use client";

export default function PrintCertificateButton() {
  return (
    <button type="button" className="no-print mpin-button" onClick={() => window.print()}>
      Cetak / Simpan sebagai PDF
    </button>
  );
}

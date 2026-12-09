export default function VerifyCertificateNotFound() {
  return (
    <main className="page" style={{ maxWidth: 640, margin: "0 auto", padding: "40px 18px" }}>
      <section className="admin-meeting-card">
        <p className="mpin-eyebrow">BITS2BYTES · VERIFIKASI SERTIFIKAT</p>
        <h1 style={{ margin: "8px 0 6px" }}>Sertifikat Tidak Ditemukan</h1>
        <p>
          Kode verifikasi sertifikat tidak valid atau belum terdaftar di sistem Bits2Bytes.
        </p>
        <p style={{ marginBottom: 0, opacity: 0.75 }}>
          Pastikan tautan atau kode QR berasal dari sertifikat resmi Bits2Bytes.
        </p>
      </section>
    </main>
  );
}

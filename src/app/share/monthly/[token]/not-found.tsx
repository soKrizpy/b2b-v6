export default function SharedMonthlyReportNotFound() {
  return (
    <main className="page" style={{ maxWidth: 640, margin: "0 auto", padding: "40px 18px" }}>
      <section className="admin-meeting-card">
        <p className="mpin-eyebrow">BITS2BYTES · LAPORAN BULANAN</p>
        <h1 style={{ margin: "8px 0 6px" }}>Tautan Tidak Berlaku</h1>
        <p>
          Tautan laporan bulanan dan invoice ini tidak ditemukan, sudah kedaluwarsa, atau telah dicabut oleh Admin.
        </p>
        <p style={{ marginBottom: 0, opacity: 0.75 }}>
          Silakan hubungi Admin Bits2Bytes untuk meminta tautan terbaru.
        </p>
      </section>
    </main>
  );
}

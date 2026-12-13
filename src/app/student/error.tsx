"use client";

export default function StudentError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="page" role="alert" style={{ padding: 24, textAlign: "center" }}>
      <h1>Halaman belum bisa dimuat</h1>
      <p>Coba muat ulang halaman. Jika masih terjadi, hubungi admin.</p>
      <button type="button" className="mpin-button" onClick={reset}>Coba lagi</button>
    </main>
  );
}

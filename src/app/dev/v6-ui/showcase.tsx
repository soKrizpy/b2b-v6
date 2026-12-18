"use client";

import { useEffect, useState } from "react";
import {
  AVATAR_CHARACTERS,
  AVATAR_COLORS,
  AvatarSvg,
  Badge,
  Button,
  Card,
  EmptyState,
  ProgressBar,
  StarRating,
  type AvatarColor,
} from "@/components/ui";

export default function V6UiShowcase() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedColor, setSelectedColor] = useState<AvatarColor>("biru");
  const [actionMessage, setActionMessage] = useState("Tekan Tab dan Enter di salah satu tombol untuk menguji fokus keyboard.");

  useEffect(() => {
    const previousTheme = document.documentElement.getAttribute("data-theme");
    const previousMode = document.documentElement.getAttribute("data-mode");
    const previousColorScheme = document.documentElement.style.colorScheme;
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-mode", theme);
    document.documentElement.style.colorScheme = theme;
    return () => {
      if (previousTheme === null) {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", previousTheme);
      }
      if (previousMode === null) {
        document.documentElement.removeAttribute("data-mode");
      } else {
        document.documentElement.setAttribute("data-mode", previousMode);
      }
      document.documentElement.style.colorScheme = previousColorScheme;
    };
  }, [theme]);

  return (
    <div className="v6-scope">
      <main className="v6-dev-main">
        <header className="v6-dev-header">
          <div>
            <p className="v6-dev-eyebrow">BITS2BYTES V6 · DEV PREVIEW</p>
            <h1>Sistem Desain &amp; Komponen Dasar</h1>
            <p className="v6-dev-muted">
              Halaman pratinjau internal untuk mode pengembangan. Menjadi 404 pada build production.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            aria-pressed={theme === "dark"}
          >
            {theme === "light" ? "Aktifkan Mode Gelap" : "Aktifkan Mode Terang"}
          </Button>
        </header>

        <Card padding="md">
          <h2>Tombol (Button)</h2>
          <p className="v6-dev-muted">{actionMessage}</p>
          <div className="v6-dev-row" style={{ marginTop: "1rem" }}>
            <Button
              variant="primary"
              onClick={() => setActionMessage("Tombol Utama berhasil ditekan!")}
            >
              Mulai Belajar
            </Button>
            <Button
              variant="secondary"
              onClick={() => setActionMessage("Tombol Sekunder berhasil ditekan!")}
            >
              Lihat Materi
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActionMessage("Tombol Ghost berhasil ditekan!")}
            >
              Lewati Dulu
            </Button>
            <Button variant="primary" size="lg" onClick={() => setActionMessage("Tombol Besar berhasil ditekan!")}>
              Lanjutkan Misi
            </Button>
            <Button variant="secondary" disabled>
              Terkunci
            </Button>
          </div>
        </Card>

        <div className="v6-dev-grid">
          <Card tone="default" padding="md" interactive>
            <h3>Kartu Standar</h3>
            <p className="v6-dev-muted">Sudut membulat 20px dan bayangan lembut untuk materi utama.</p>
          </Card>
          <Card tone="muted" padding="md">
            <h3>Kartu Netral</h3>
            <p className="v6-dev-muted">Digunakan untuk informasi pendamping atau ringkasan.</p>
          </Card>
          <Card tone="highlight" padding="md">
            <h3>Kartu Sorotan</h3>
            <p>Menandai langkah belajar berikutnya yang siap dibuka.</p>
          </Card>
          <Card tone="encourage" padding="md">
            <h3>Pesan Semangat</h3>
            <p>Belum tepat, tidak apa-apa! Yuk cek lagi urutan blok kode dan coba sekali lagi.</p>
          </Card>
        </div>

        <Card padding="md">
          <h2>Lencana Pencapaian (Badge)</h2>
          <div className="v6-dev-row" style={{ marginTop: "0.75rem" }}>
            <Badge tone="primary">Penjelajah Kode</Badge>
            <Badge tone="secondary">Karya Pertama</Badge>
            <Badge tone="success">Misi Tuntas</Badge>
            <Badge tone="encourage">Terus Mencoba</Badge>
            <Badge tone="neutral">Menunggu Penilaian</Badge>
          </div>
        </Card>

        <Card padding="md">
          <h2>Progres &amp; Penilaian Bintang</h2>
          <div style={{ display: "grid", gap: "1.25rem", marginTop: "0.75rem" }}>
            <ProgressBar label="Progres Modul Begin to Scratch" value={68} tone="primary" />
            <ProgressBar label="Latihan Mandiri" value={100} tone="success" />
            <div className="v6-dev-row">
              <div>
                <p className="v6-dev-muted" style={{ marginBottom: "0.35rem" }}>Sudah dinilai:</p>
                <StarRating value={4} label="Keaktifan" />
              </div>
              <div>
                <p className="v6-dev-muted" style={{ marginBottom: "0.35rem" }}>Nilai kosong:</p>
                <StarRating value={null} label="Kreativitas" />
              </div>
            </div>
          </div>
        </Card>

        <Card padding="md">
          <h2>Avatar Karakter Dasar (SVG Inline)</h2>
          <p className="v6-dev-muted">Pilih warna latar avatar:</p>
          <div className="v6-dev-row" style={{ marginTop: "0.75rem", marginBottom: "1rem" }}>
            {AVATAR_COLORS.map((colorOption) => (
              <Button
                key={colorOption.id}
                variant={selectedColor === colorOption.id ? "primary" : "secondary"}
                onClick={() => setSelectedColor(colorOption.id)}
              >
                {colorOption.label}
              </Button>
            ))}
          </div>
          <div className="v6-dev-grid">
            {AVATAR_CHARACTERS.map((char) => (
              <div className="v6-dev-avatar-item" key={char.id}>
                <AvatarSvg character={char.id} color={selectedColor} size={72} />
                <strong>{char.label}</strong>
              </div>
            ))}
          </div>
        </Card>

        <EmptyState
          title="Belum ada jadwal kelas hari ini"
          description="Sambil menunggu kelas berikutnya, kamu bisa mengulang materi favorit atau mencoba tantangan latihan."
          action={
            <Button
              variant="primary"
              onClick={() => setActionMessage("Tombol aksi EmptyState ditekan!")}
            >
              Jelajahi Materi
            </Button>
          }
        />
      </main>
    </div>
  );
}

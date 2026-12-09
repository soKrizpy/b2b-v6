export default function StudentDashboardLoading() {
  return (
    <main className="student-skeleton-page" role="status" aria-busy="true" aria-label="Memuat beranda siswa...">
      <section className="student-skeleton-card">
        <div className="student-skeleton-block is-short" />
        <div className="student-skeleton-block is-title" />
        <div className="student-skeleton-block" />
      </section>
      <section className="student-skeleton-card">
        <div className="student-skeleton-block is-short" />
        <div className="student-skeleton-block is-title" />
        <div className="student-skeleton-block" />
      </section>
      <div className="student-skeleton-grid">
        <div className="student-skeleton-block is-tall" />
        <div className="student-skeleton-block is-tall" />
        <div className="student-skeleton-block is-tall" />
      </div>
    </main>
  );
}

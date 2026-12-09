export default function StudentLessonsLoading() {
  return (
    <main className="student-skeleton-page" role="status" aria-busy="true" aria-label="Memuat Peta Petualangan...">
      <section className="student-skeleton-card">
        <div className="student-skeleton-block is-short" />
        <div className="student-skeleton-block is-title" />
        <div className="student-skeleton-block is-map" />
      </section>
      <section className="student-skeleton-card">
        <div className="student-skeleton-block is-short" />
        <div className="student-skeleton-grid">
          <div className="student-skeleton-block is-tall" />
          <div className="student-skeleton-block is-tall" />
        </div>
      </section>
    </main>
  );
}

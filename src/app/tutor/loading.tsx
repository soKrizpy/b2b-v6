export default function TutorLoading() {
  return (
    <main className="page tutor-dashboard" aria-busy="true" aria-label="Memuat dashboard Tutor">
      <div className="tutor-loading-line tutor-loading-title" />
      <div className="tutor-loading-metrics"><div /><div /></div>
      <section className="tutor-loading-panel">
        <div className="tutor-loading-line" />
        <div className="tutor-loading-card" />
        <div className="tutor-loading-card" />
      </section>
    </main>
  );
}

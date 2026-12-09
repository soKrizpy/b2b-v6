export default function TutorReportsLoading() {
  return (
    <main className="page tutor-reports-page" aria-busy="true" aria-label="Memuat laporan sesi">
      <div className="tutor-loading-line tutor-loading-title" />
      <div className="tutor-loading-panel">
        <div className="tutor-loading-card" />
        <div className="tutor-loading-card" />
        <div className="tutor-loading-card" />
      </div>
    </main>
  );
}

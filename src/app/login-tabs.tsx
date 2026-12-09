"use client";

import { useState, type KeyboardEvent } from "react";
import { Card } from "@/components/ui";
import StudentLoginForm from "./student/login/form";
import StaffLoginForm from "./staff-login-form";

type LoginTab = "student" | "staff";

export default function LoginTabs({
  initialTab = "student",
  configWarning,
}: {
  initialTab?: LoginTab;
  configWarning?: string;
}) {
  const [activeTab, setActiveTab] = useState<LoginTab>(initialTab);

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextTab: LoginTab = activeTab === "student" ? "staff" : "student";
    setActiveTab(nextTab);
    const nextId = nextTab === "student" ? "student-login-tab" : "staff-login-tab";
    document.getElementById(nextId)?.focus();
  }

  return (
    <div className="v6-scope">
      <a className="v6-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <main id="main-content" className="v6-auth-main" tabIndex={-1}>
        <div className="v6-auth-art" aria-hidden="true">
<svg className="v6-mascot" viewBox="0 0 240 240" width="240" height="240" role="img" aria-label="Maskot tarsius Bits2Bytes">
  <path d="M54 164C17 173 15 213 43 217c18 3 29-14 18-25" fill="none" stroke="#102B55" strokeWidth="13" strokeLinecap="round"/>
  <path d="M186 164c37 9 39 49 11 53-18 3-29-14-18-25" fill="none" stroke="#102B55" strokeWidth="13" strokeLinecap="round"/>
  <path d="M73 151c-29 14-34 38-21 49 11 9 29 4 39-9M167 151c29 14 34 38 21 49-11 9-29 4-39-9" fill="#102B55" stroke="#102B55" strokeWidth="7" strokeLinejoin="round"/>
  <path d="M46 77C24 38 44 17 75 37c14 9 20 25 19 43M194 77c22-39 2-60-29-40-14 9-20 25-19 43" fill="#102B55" stroke="#102B55" strokeWidth="8" strokeLinejoin="round"/>
  <path d="M54 69C44 48 55 39 72 52c8 6 12 15 12 25M186 69c10-21-1-30-18-17-8 6-12 15-12 25" fill="#B7E432"/>
  <path d="M42 112c0-45 35-77 78-77s78 32 78 77c0 48-33 78-78 78s-78-30-78-78Z" fill="#102B55" stroke="#0A1D3B" strokeWidth="7"/>
  <ellipse cx="87" cy="106" rx="31" ry="36" fill="#B7E432"/>
  <ellipse cx="153" cy="106" rx="31" ry="36" fill="#B7E432"/>
  <ellipse cx="89" cy="108" rx="20" ry="26" fill="#071A36"/>
  <ellipse cx="151" cy="108" rx="20" ry="26" fill="#071A36"/>
  <circle cx="96" cy="96" r="7" fill="#FFFFFF"/>
  <circle cx="158" cy="96" r="7" fill="#FFFFFF"/>
  <path d="M111 139q9-8 18 0" fill="none" stroke="#B7E432" strokeWidth="6" strokeLinecap="round"/>
  <path d="M108 148q12 18 24 0" fill="none" stroke="#B7E432" strokeWidth="6" strokeLinecap="round"/>
  <path d="M72 180q-5 17 8 23M168 180q5 17-8 23" fill="none" stroke="#B7E432" strokeWidth="9" strokeLinecap="round"/>
  <path d="M108 197h24" stroke="#102B55" strokeWidth="9" strokeLinecap="round"/>
  <path d="M64 215q36 13 72 0" fill="none" stroke="#B7E432" strokeWidth="7" strokeLinecap="round"/>
</svg><p className="v6-auth-art-caption">Belajar coding itu seru!</p></div>
        <Card className="v6-auth-card" padding="lg">
          <header className="v6-auth-header">
            <img src="/logo/b2b-green-128.webp" width="72" height="72" alt="" decoding="async" className="v6-auth-logo" />
            <h1>Bits2Bytes</h1>
          </header>

          {configWarning ? (
            <p className="v6-alert v6-auth-alert" role="alert">
              {configWarning}
            </p>
          ) : null}

          <div
            className="v6-tabs"
            role="tablist"
            aria-label="Pilih jenis akun"
            onKeyDown={handleTabKeyDown}
          >
            <button
              id="student-login-tab"
              className="v6-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "student"}
              aria-controls="student-login-panel"
              onClick={() => setActiveTab("student")}
            >
              Aku Siswa
            </button>
            <button
              id="staff-login-tab"
              className="v6-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "staff"}
              aria-controls="staff-login-panel"
              onClick={() => setActiveTab("staff")}
            >
              Staf
            </button>
          </div>

          {activeTab === "student" ? (
            <section id="student-login-panel" role="tabpanel" aria-labelledby="student-login-tab">
              <h2 className="v6-auth-panel-title">Masuk sebagai Siswa</h2>
              <StudentLoginForm />
            </section>
          ) : (
            <section id="staff-login-panel" role="tabpanel" aria-labelledby="staff-login-tab">
              <h2 className="v6-auth-panel-title">Masuk sebagai Staf</h2>
              <StaffLoginForm />
            </section>
          )}
        </Card>
      </main>
      <style jsx global>{`
        .v6-auth-main {
          box-sizing: border-box;
          min-height: 100svh;
          height: 100svh;
          overflow: hidden;
          padding: clamp(8px, 2vh, 20px) clamp(12px, 3vw, 24px);
          gap: clamp(8px, 1.5vh, 16px);
        }
        .v6-auth-card {
          box-sizing: border-box;
          width: min(100%, 500px);
          max-height: calc(100svh - 16px);
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: clamp(12px, 2.2vh, 24px) !important;
        }
        .v6-auth-header {
          gap: clamp(2px, .6vh, 8px);
        }
        .v6-auth-logo {
          width: clamp(42px, 7vh, 64px);
          height: clamp(42px, 7vh, 64px);
          object-fit: contain;
        }
        .v6-tabs {
          margin-top: clamp(8px, 1.5vh, 16px);
          margin-bottom: clamp(8px, 1.5vh, 16px);
        }
        .v6-form {
          gap: clamp(8px, 1.4vh, 16px);
          margin-top: clamp(8px, 1.4vh, 16px);
        }
        .v6-field {
          gap: clamp(3px, .6vh, 8px);
        }
        .v6-input,
        .v6-tab {
          min-height: clamp(40px, 6vh, 48px);
        }
        .v6-auth-panel-title {
          font-size: clamp(1rem, 2.2vh, 1.25rem);
        }
        @media (max-height: 700px) {
          .v6-auth-art { display: none; }
          .v6-auth-main { grid-template-rows: minmax(0, 1fr); }
          .v6-auth-card { align-self: center; }
        }
        @media (max-height: 560px) {
          .v6-auth-main { padding-block: 6px; }
          .v6-auth-card { padding: 10px !important; }
          .v6-auth-header h1 { font-size: 1.2rem; }
          .v6-auth-logo { width: 36px; height: 36px; }
          .v6-tabs { margin-block: 6px; }
          .v6-form { gap: 6px; margin-top: 6px; }
          .v6-input, .v6-tab { min-height: 36px; }
        }
      `}</style>
    </div>
  );
}

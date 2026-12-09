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
        <Card className="v6-auth-card" padding="lg">
          <header className="v6-auth-header">
            <p className="v6-dev-eyebrow">PLATFORM PEMBELAJARAN CODING</p>
            <img src="/logo/b2b-green-128.webp" width="72" height="72" alt="" decoding="async" className="v6-auth-logo" />
            <h1>Bits2Bytes</h1>
            <p>Belajar, berlatih, berkarya, dan berkembang bersama.</p>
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
              <p className="v6-dev-muted">Masukkan nomor WhatsApp terdaftar dan MPIN enam digit.</p>
              <StudentLoginForm />
            </section>
          ) : (
            <section id="staff-login-panel" role="tabpanel" aria-labelledby="staff-login-tab">
              <h2 className="v6-auth-panel-title">Masuk sebagai Staf</h2>
              <p className="v6-dev-muted">Tutor dan Admin masuk menggunakan email dan kata sandi akun masing-masing.</p>
              <StaffLoginForm />
            </section>
          )}
        </Card>
      </main>
    </div>
  );
}

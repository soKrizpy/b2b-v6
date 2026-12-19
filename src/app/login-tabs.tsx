"use client";

import { useState, type KeyboardEvent } from "react";
import { Card } from "@/components/ui";
import StudentLoginForm from "./student/login/form";
import StaffLoginForm from "./staff-login-form";
import ThemeSwitcher from "@/components/theme-switcher";

type LoginTab = "student" | "staff";

export default function LoginTabs({
  initialTab = "student",
  configWarning,
}: {
  initialTab?: LoginTab;
  configWarning?: string;
}) {
  const [activeTab, setActiveTab] = useState<LoginTab>(initialTab);
  const [isTyping, setIsTyping] = useState(false);
  const [isPassword, setIsPassword] = useState(false);
  const [eyeOpen, setEyeOpen] = useState(false);

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextTab: LoginTab = activeTab === "student" ? "staff" : "student";
    setActiveTab(nextTab);
    setIsTyping(false);
    setIsPassword(false);
    setEyeOpen(false);
    const nextId = nextTab === "student" ? "student-login-tab" : "staff-login-tab";
    document.getElementById(nextId)?.focus();
  }

  return (
    <div className="v6-scope">
      <a className="v6-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <main id="main-content" className="v6-auth-main" tabIndex={-1}
        onChangeCapture={(event) => {
          // Read actual value changes: mobile keyboards and assistive input
          // methods may not emit conventional keyboard events.
          const target = event.target as HTMLInputElement;
          if (target.id === "staff-email" || target.id === "student-phone") {
            setIsTyping(Boolean(target.value));
            setIsPassword(false);
          }
          if (target.id === "staff-password" || target.id === "student-mpin") {
            setIsPassword(Boolean(target.value));
            setIsTyping(false);
          }
        }}
        onBlurCapture={(event) => {
          const nextTarget = event.relatedTarget as HTMLElement | null;
          if (nextTarget?.closest(".v6-eye-toggle")) return;
          setIsTyping(false);
          setIsPassword(false);
        }}
        onPointerDownCapture={(event) => { if ((event.target as HTMLElement).closest(".v6-eye-toggle")) setEyeOpen(true); }}
        onPointerUpCapture={(event) => { if ((event.target as HTMLElement).closest(".v6-eye-toggle")) setEyeOpen(false); }}
        onPointerCancelCapture={() => setEyeOpen(false)}
      >
        <div className="v6-auth-brandbar">
          <ThemeSwitcher />
        </div>
        <div className="v6-auth-art" aria-hidden="true">
          <div className="v6-auth-stage">
            <div className="v6-auth-stage-aura" />
            <img
              className="v6-mascot-image"
              src={eyeOpen ? "/mascot/peek.webp" : isPassword ? "/mascot/cover-eyes.webp" : isTyping ? "/mascot/typing.webp" : "/mascot/idle.webp"}
              width="420"
              height="284"
              alt=""
              aria-hidden="true"
              decoding="async"
              fetchPriority="high"
              draggable={false}
            />
            <p className="v6-auth-art-caption">Belajar coding itu seru!</p>
            <p className="v6-auth-art-subtitle">Bangun game, animasi, dan proyek kreatifmu bersama tutor.</p>
          </div>
        </div>
        <section className="v6-auth-panel" aria-label="Masuk ke Bits2Bytes">
          <header className="v6-auth-brand-header">
            <a className="v6-auth-brand" href="/" aria-label="bits2bytes">
              <img className="v6-auth-brand-logo v6-auth-brand-logo--light" src="/logo/b2b-green-128.webp" width="48" height="48" alt="" decoding="async" />
              <img className="v6-auth-brand-logo v6-auth-brand-logo--dark" src="/logo/b2b-white-128.webp" width="48" height="48" alt="" decoding="async" />
              <strong>bits<span className="site-brand-accent">2</span>bytes</strong>
            </a>
            <p className="v6-auth-brand-tagline">Belajar · Praktik · Berkarya</p>
          </header>
          <Card className="v6-auth-card" padding="lg">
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
              onClick={() => { setActiveTab("student"); setIsTyping(false); setIsPassword(false); setEyeOpen(false); }}
            >
              Siswa
            </button>
            <button
              id="staff-login-tab"
              className="v6-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === "staff"}
              aria-controls="staff-login-panel"
              onClick={() => { setActiveTab("staff"); setIsTyping(false); setIsPassword(false); setEyeOpen(false); }}
            >
              Tutor
            </button>
          </div>

          {activeTab === "student" ? (
            <div id="student-login-panel" role="tabpanel" aria-labelledby="student-login-tab">
              <h2 className="v6-auth-panel-title">Masuk sebagai Siswa</h2>
              <StudentLoginForm />
            </div>
          ) : (
            <div id="staff-login-panel" role="tabpanel" aria-labelledby="staff-login-tab">
              <h2 className="v6-auth-panel-title">Masuk sebagai Tutor</h2>
              <StaffLoginForm />
            </div>
          )}
          </Card>
        </section>
      </main>
    </div>
  );
}

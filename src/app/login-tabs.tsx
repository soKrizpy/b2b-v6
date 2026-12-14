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
  const [isLaughing, setIsLaughing] = useState(false);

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
      <main id="main-content" className="v6-auth-main" tabIndex={-1}
        onFocusCapture={(event) => {
          const target = event.target as HTMLInputElement;
          if (target.type === "email" || target.type === "tel") { setIsTyping(true); setIsPassword(false); setIsLaughing(false); }
          if (target.type === "password") { setIsPassword(true); setIsTyping(false); setIsLaughing(false); }
        }}
        onChangeCapture={(event) => {
          const target = event.target as HTMLInputElement;
          if (target.type === "email" || target.type === "tel") { setIsTyping(true); setIsPassword(false); }
          if (target.id === "staff-password" || target.id === "student-mpin") { setIsPassword(true); setIsTyping(false); }
        }}
        onClickCapture={(event) => { if ((event.target as HTMLElement).closest(".v6-eye-toggle")) setEyeOpen((open) => !open); }}
        onSubmitCapture={() => { setIsLaughing(true); setEyeOpen(false); }}
      >
        <div className="v6-auth-brandbar">
          <a className="v6-auth-brand" href="/" aria-label="bits2bytes">
            <img src="/logo/b2b-green-128.webp" width="36" height="36" alt="" decoding="async" />
            <strong>bits<span className="site-brand-accent">2</span>bytes</strong>
          </a>
          <ThemeSwitcher />
        </div>
        <div className="v6-auth-art" aria-hidden="true">
          <div className={`b2b-tarsier ${isTyping ? "is-typing" : ""} ${isPassword ? "is-password" : ""} ${eyeOpen ? "eye-open" : ""} ${isLaughing ? "is-laughing" : ""}`}>
          <svg className="v6-mascot" viewBox="0 0 320 300">
            <ellipse cx="160" cy="270" rx="112" ry="13" fill="#102B55" opacity=".12"/>
            <path className="tarsier-tail" d="M88 198C35 213 31 258 65 262c25 3 36-19 18-31 31 2 46-18 35-37" fill="none" stroke="#102B55" strokeWidth="13" strokeLinecap="round"/>
            <path d="M116 188c-26 10-35 35-23 51 10 13 29 9 39-5M204 188c26 10 35 35 23 51-10 13-29 9-39-5" fill="#102B55" stroke="#102B55" strokeWidth="8"/>
            <path d="M111 91c-25-48-2-69 29-39l13 28M209 91c25-48 2-69-29-39l-13 28" fill="#102B55" stroke="#102B55" strokeWidth="9"/>
            <path d="M118 82c-12-25-1-34 17-17l8 19M202 82c12-25 1-34-17-17l-8 19" fill="#B7E432"/>
            <path d="M91 136c0-51 30-83 69-83s69 32 69 83c0 48-29 76-69 76s-69-28-69-76Z" fill="#102B55" stroke="#0A1D3B" strokeWidth="8"/>
            <ellipse cx="132" cy="128" rx="28" ry="32" fill="#B7E432"/><ellipse cx="188" cy="128" rx="28" ry="32" fill="#B7E432"/>
            <ellipse cx="134" cy="130" rx="17" ry="23" fill="#071A36"/><ellipse cx="186" cy="130" rx="17" ry="23" fill="#071A36"/>
            <circle cx="140" cy="119" r="6" fill="white"/><circle cx="192" cy="119" r="6" fill="white"/>
            <path className="tarsier-smile" d="M143 166q17 15 34 0" fill="none" stroke="#B7E432" strokeWidth="6" strokeLinecap="round"/>
            <path className="tarsier-laugh" d="M143 160q17 32 34 0" fill="#B7E432" stroke="#B7E432" strokeWidth="4"/>
            <path className="tarsier-cover-tail" d="M111 104C132 76 185 76 207 105c-16 7-27 20-39 27-18-13-37-21-57-28Z" fill="#B7E432" stroke="#102B55" strokeWidth="7"/>
            <path d="M110 214h100l25 39H85l25-39Z" fill="#102B55"/><path d="M79 252h162l-12 13H91l-12-13Z" fill="#B7E432" stroke="#102B55" strokeWidth="5"/>
            <path d="M120 221h80l10 23h-100l10-23Z" fill="#173D70"/><path d="M151 230h18" stroke="#B7E432" strokeWidth="4" strokeLinecap="round"/>
          </svg>
          <p className="v6-auth-art-caption">Belajar coding itu seru!</p>
          </div>
        </div>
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
              onClick={() => setActiveTab("student")}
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
              onClick={() => setActiveTab("staff")}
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
          gap: clamp(6px, 0.9vh, 10px);
        }
        .v6-field label {
          line-height: 1.35;
        }
        .v6-input,
        .v6-tab {
          min-height: clamp(40px, 6vh, 48px);
        }
        .v6-auth-panel-title {
          font-size: clamp(1rem, 2.2vh, 1.25rem);
        }
        @media (max-height: 700px) {
          .v6-auth-art { transform: scale(.72); transform-origin: center; }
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

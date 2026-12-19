"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TransitionEvent } from "react";
import { Card } from "@/components/ui";
import StudentLoginForm from "./student/login/form";
import StaffLoginForm from "./staff-login-form";
import ThemeSwitcher from "@/components/theme-switcher";

type LoginTab = "student" | "staff";

type MascotPose = "idle" | "typing" | "cover-eyes" | "peek";

const MASCOT_POSES: Record<MascotPose, string> = {
  idle: "/mascot/idle.webp",
  typing: "/mascot/typing.webp",
  "cover-eyes": "/mascot/cover-eyes.webp",
  peek: "/mascot/peek.webp",
};

const mascotPoseLoads = new Map<MascotPose, Promise<void>>();

function preloadMascotPose(pose: MascotPose): Promise<void> {
  const cached = mascotPoseLoads.get(pose);
  if (cached) return cached;

  const image = new Image();
  const loading = new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error(`Unable to load mascot pose: ${pose}`));
    image.src = MASCOT_POSES[pose];
    if (image.complete) {
      if (image.naturalWidth > 0) resolve();
      else reject(new Error(`Unable to load mascot pose: ${pose}`));
    }
  }).then(async () => {
    // Decode this same preloaded image before it enters the visible layer.
    if (typeof image.decode === "function") await image.decode();
  }).catch((error: unknown) => {
    mascotPoseLoads.delete(pose);
    throw error;
  });

  mascotPoseLoads.set(pose, loading);
  return loading;
}

function MascotArtwork({ pose }: { pose: MascotPose }) {
  const [displayedPose, setDisplayedPose] = useState<MascotPose>("idle");
  const [, setPendingPose] = useState<MascotPose | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const displayedPoseRef = useRef<MascotPose>("idle");
  const isVisibleRef = useRef(true);
  const transitionToken = useRef(0);
  const fadeFallbackTimer = useRef<number | null>(null);
  const pendingPoseRef = useRef<MascotPose | null>(null);

  function updateVisibility(visible: boolean) {
    isVisibleRef.current = visible;
    setIsVisible(visible);
  }

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 900px)");
    const warmDesktopPoses = () => {
      if (!desktopQuery.matches) return;
      void Promise.all((Object.keys(MASCOT_POSES) as MascotPose[]).map(preloadMascotPose)).catch(() => {
        // A failed optional preload must not affect the login form.
      });
    };
    warmDesktopPoses();
    desktopQuery.addEventListener("change", warmDesktopPoses);
    return () => desktopQuery.removeEventListener("change", warmDesktopPoses);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const requestToken = ++transitionToken.current;

    if (fadeFallbackTimer.current !== null) {
      window.clearTimeout(fadeFallbackTimer.current);
      fadeFallbackTimer.current = null;
    }

    if (pose === displayedPoseRef.current) {
      pendingPoseRef.current = null;
      setPendingPose(null);
      updateVisibility(true);
      return () => {
        cancelled = true;
        if (fadeFallbackTimer.current !== null) {
          window.clearTimeout(fadeFallbackTimer.current);
          fadeFallbackTimer.current = null;
        }
      };
    }

    // Discard an older queued pose immediately when a newer request arrives.
    pendingPoseRef.current = null;
    setPendingPose(null);
    void preloadMascotPose(pose).then(() => {
      if (cancelled || requestToken !== transitionToken.current) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        displayedPoseRef.current = pose;
        setDisplayedPose(pose);
        setPendingPose(null);
        updateVisibility(true);
        return;
      }

      // If a previous fade already reached zero, replace the source now.
      if (!isVisibleRef.current) {
        displayedPoseRef.current = pose;
        setDisplayedPose(pose);
        setPendingPose(null);
        updateVisibility(true);
        return;
      }

      // Fade the only visible image completely out before changing its source.
      pendingPoseRef.current = pose;
      setPendingPose(pose);
      updateVisibility(false);

      // Browsers can occasionally omit transitionend (e.g. when a tab is
      // backgrounded or the transition is interrupted). Never leave the
      // mascot permanently hidden: complete the same guarded swap as fallback.
      fadeFallbackTimer.current = window.setTimeout(() => {
        if (requestToken !== transitionToken.current || isVisibleRef.current) return;
        const nextPose = pendingPoseRef.current;
        if (!nextPose) return;
        displayedPoseRef.current = nextPose;
        setDisplayedPose(nextPose);
        pendingPoseRef.current = null;
        setPendingPose(null);
        window.requestAnimationFrame(() => {
          if (requestToken === transitionToken.current) updateVisibility(true);
        });
        fadeFallbackTimer.current = null;
      }, 220);
    }).catch(() => {
      // Keep the last decoded pose visible if an asset cannot be loaded.
    });

    return () => { cancelled = true; };
  }, [pose]);

  function finishFadeOut(event: TransitionEvent<HTMLImageElement>) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "opacity" ||
      isVisibleRef.current ||
      !pendingPoseRef.current
    ) return;

    if (fadeFallbackTimer.current !== null) {
      window.clearTimeout(fadeFallbackTimer.current);
      fadeFallbackTimer.current = null;
    }

    const nextPose = pendingPoseRef.current;
    displayedPoseRef.current = nextPose;
    setDisplayedPose(nextPose);
    pendingPoseRef.current = null;
    setPendingPose(null);

    // The source changes while opacity is zero; reveal only the new pose.
    const completedToken = transitionToken.current;
    window.requestAnimationFrame(() => {
      if (completedToken === transitionToken.current) updateVisibility(true);
    });
  }

  return (
    <div className="v6-mascot-frame">
      <img
        className={`v6-mascot-image${isVisible ? " is-visible" : " is-hidden"}`}
        src={MASCOT_POSES[displayedPose]}
        width="420"
        height="284"
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
        draggable={false}
        onTransitionEnd={finishFadeOut}
      />
    </div>
  );
}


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

  const desiredMascotPose: MascotPose = eyeOpen ? "peek" : isPassword ? "cover-eyes" : isTyping ? "typing" : "idle";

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
            <MascotArtwork pose={desiredMascotPose} />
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

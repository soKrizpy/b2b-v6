import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
const read=(path:string)=>readFileSync(resolve(process.cwd(),path),"utf8");
describe("login visual and password controls",()=>{
it("reveals staff password only while the eye control is held",()=>{const s=read("src/app/staff-login-form.tsx");expect(s).toContain('type={showPassword ? "text" : "password"}');expect(s).toContain('aria-label="Tahan untuk melihat kata sandi"');expect(s).toContain('onPointerDown={() => setShowPassword(true)}');expect(s).toContain('onPointerUp={() => setShowPassword(false)}');expect(s).toContain('onPointerCancel={() => setShowPassword(false)}');expect(s).toContain('onPointerLeave={() => setShowPassword(false)}');expect(s).toContain('onBlur={() => setShowPassword(false)}');expect(s).toContain('type="button"');expect(s).not.toContain('onClick={() => setShowPassword');});
it("preserves login copy, empty-alt logo, and decorative panel semantics",()=>{const s=read("src/app/login-tabs.tsx");expect(s).toContain('className="v6-auth-brandbar"');expect(s).toContain('className="v6-auth-brand-header"');expect(s).toContain('className="v6-auth-brand-tagline">Belajar · Praktik · Berkarya</p>');expect(s).toContain('aria-label="bits2bytes"');expect(s).toContain('<strong>bits<span className="site-brand-accent">2</span>bytes</strong>');expect(s).toContain('<ThemeSwitcher />');expect(s).toContain("Siswa");expect(s).toContain("Tutor");expect(s).toContain('id="student-login-panel" role="tabpanel"');expect(s).toContain('id="staff-login-panel" role="tabpanel"');expect(s).toContain("Lewati ke konten utama");expect(s).toContain('src="/logo/b2b-green-128.webp" width="48" height="48" alt=""');expect(s).toContain('src="/logo/b2b-white-128.webp" width="48" height="48" alt=""');expect(s).toContain('className="v6-auth-art" aria-hidden="true"');expect(s).toContain("Belajar coding itu seru!");});
it("uses pointer hold only to change the existing MPIN input type",()=>{const s=read("src/app/student/login/form.tsx");expect(s).toContain('aria-label="Tahan untuk melihat MPIN"');expect(s).toContain('onPointerDown={() => document.getElementById("student-mpin")?.setAttribute("type", "text")}');expect(s).toContain('onPointerUp={() => document.getElementById("student-mpin")?.setAttribute("type", "password")}');expect(s).toContain('onPointerLeave={() => document.getElementById("student-mpin")?.setAttribute("type", "password")}');expect(s).toContain('onBlur={() => document.getElementById("student-mpin")?.setAttribute("type", "password")}');expect(s).not.toContain("setMpinVisible");});
});
describe("centered login brand layout",()=>{
it("places the responsive brand header above the shared login card without changing login roles",()=>{
const s=read("src/app/login-tabs.tsx");
const c=read("src/app/globals.css");
expect(s).toContain('className="v6-auth-panel"');
expect(s).toContain('className="v6-auth-brand-header"');
expect(s).toContain("Belajar · Praktik · Berkarya");
expect(s).toContain('className="v6-auth-card"');
expect(c).toContain(".v6-auth-panel {");
expect(c).toContain("row-gap:28px;");
expect(c).toContain("html[data-mode=\"dark\"] .v6-auth-brand-logo--dark { display:block; }");
expect(c).toContain("@media (min-width:900px)");
expect(c).toContain("@media (max-width:760px)");
expect(s).toContain('id="student-login-panel" role="tabpanel"');
expect(s).toContain('id="staff-login-panel" role="tabpanel"');
});
});

describe("interactive login mascot",()=>{
it("changes mascot pose from input value changes and eye hold",()=>{
const s=read("src/app/login-tabs.tsx");
expect(s).toContain('const desiredMascotPose: MascotPose = eyeOpen ? "peek" : isPassword ? "cover-eyes" : isTyping ? "typing" : "idle";');
expect(s).toContain('<MascotArtwork pose={desiredMascotPose} />');
expect(s).toContain('function preloadMascotPose(pose: MascotPose): Promise<void>');
expect(s).toContain('if (typeof image.decode === "function") await image.decode();');
expect(s).toContain('window.matchMedia("(min-width: 900px)")');
expect(s).toContain("const [outgoingPose, setOutgoingPose] = useState<MascotPose | null>(null);");
expect(s).toContain("setOutgoingPose(displayedPoseRef.current);");
expect(s).toContain("fadeFallbackTimer.current = window.setTimeout");
expect(s).toContain("v6-mascot-image");
expect(s).toContain('displayedPoseRef.current = pose;');
expect(s).toContain('setOutgoingPose(null);');
expect(s).not.toContain('is-hidden');
expect(s).toContain("onChangeCapture={(event) => {");
expect(s).toContain('target.id === "staff-email" || target.id === "student-phone"');
expect(s).toContain('target.id === "staff-password" || target.id === "student-mpin"');
expect(s).not.toContain("onFocusCapture=");

expect(s).toContain("onBlurCapture={(event) => {");
expect(s).toContain("if (nextTarget?.closest(\".v6-eye-toggle\")) return;");
expect(s).toContain("setIsTyping(false);");
expect(s).toContain("setIsPassword(false);");
expect(s).toContain('onPointerDownCapture={(event) => { if ((event.target as HTMLElement).closest(".v6-eye-toggle")) setEyeOpen(true); }}');
expect(s).toContain('onPointerUpCapture={(event) => { if ((event.target as HTMLElement).closest(".v6-eye-toggle")) setEyeOpen(false); }}');
const c=read("src/app/globals.css");
expect(c).toContain(".v6-mascot-frame");
expect(c).toContain("aspect-ratio:837 / 566;");
expect(c).toContain(".v6-mascot-image.is-visible {");
expect(c).toContain(".v6-mascot-image.is-outgoing {");
expect(c).toContain("animation:mascot-fade-in 10ms cubic-bezier(0.16, 1, 0.3, 1) both;");
expect(c).toContain("animation:mascot-fade-out 30ms cubic-bezier(0.4, 0, 1, 1) both;");
expect(c).not.toContain("v6-mascot-image--incoming");
expect(c).toContain("@media (prefers-reduced-motion: reduce)");
});
});


describe("login mascot feedback poses",()=>{
 it("maps verified login outcomes to happy and confuse without changing auth endpoints",()=>{
  const parent=read("src/app/login-tabs.tsx");
  const student=read("src/app/student/login/form.tsx");
  const staff=read("src/app/staff-login-form.tsx");
  expect(parent).toContain('happy: "/mascot/happy.webp"');
  expect(parent).toContain('confuse: "/mascot/confuse.webp"');
  expect(parent).toContain('onLoginSuccess={() => setFeedbackPose("happy")}');
  expect(parent).toContain('onLoginFailure={() => setFeedbackPose("confuse")}');
  expect(student).toContain("onLoginFailure?.();");
  expect(student).toContain("onLoginSuccess?.();");
  expect(staff).toContain("onLoginFailure?.();");
  expect(staff).toContain("onLoginSuccess?.();");
  expect(student).toContain('fetch("/api/student/login"');
  expect(staff).toContain("supabase.auth.signInWithPassword");
 });
});

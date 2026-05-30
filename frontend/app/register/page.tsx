"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import styles from "./register.module.css";

const PARTICLE_COLORS = ["#4D8EFF", "#ADC6FF", "#D0BCFF", "#571BC1", "#7C5CFC"];

function FloatingParticles({ count = 40 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    type Particle = {
      x: number; y: number; r: number;
      color: string; opacity: number;
      vx: number; vy: number;
      phase: number; phaseSpeed: number;
    };

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.6,
      color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      opacity: Math.random() * 0.4 + 0.15,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.3 + 0.1),
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: Math.random() * 0.012 + 0.004,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.phase += p.phaseSpeed;
        p.x += p.vx + Math.sin(p.phase) * 0.4;
        p.y += p.vy;

        if (p.y < -4) p.y = canvas.height + 4;
        if (p.x < -4) p.x = canvas.width + 4;
        if (p.x > canvas.width + 4) p.x = -4;

        const alpha = p.opacity * (0.7 + 0.3 * Math.sin(p.phase * 1.3));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [count]);

  return <canvas ref={canvasRef} className={styles.particlesCanvas} />;
}

function AIVisualization() {
  return (
    <div className={styles.aiViz}>
      {/* Orbital rings + pulsing nodes */}
      <svg viewBox="0 0 320 320" width="320" height="320" className={styles.aiVizSvg} aria-hidden="true">
        {/* Expanding pulse rings */}
        <circle cx="160" cy="160" r="64" fill="none" stroke="rgba(77,142,255,0.55)" strokeWidth="1.5" className={styles.pulseExpand1} />
        <circle cx="160" cy="160" r="64" fill="none" stroke="rgba(77,142,255,0.45)" strokeWidth="1" className={styles.pulseExpand2} />
        <circle cx="160" cy="160" r="64" fill="none" stroke="rgba(208,188,255,0.4)" strokeWidth="1" className={styles.pulseExpand3} />

        {/* Center ambient glow fills */}
        <circle cx="160" cy="160" r="72" fill="rgba(77,142,255,0.04)" />
        <circle cx="160" cy="160" r="54" fill="rgba(87,27,193,0.08)" />

        {/* Ring 1: wide flat ellipse, slow clockwise, 4 nodes */}
        <g className={styles.orbit1}>
          <ellipse cx="160" cy="160" rx="142" ry="44" fill="none" stroke="rgba(173,198,255,0.22)" strokeWidth="1" strokeDasharray="4 7" />
          <circle cx="160" cy="116" r="5"   fill="#4D8EFF" className={styles.nodeA} />
          <circle cx="160" cy="204" r="3.5" fill="#ADC6FF" className={styles.nodeB} />
          <circle cx="18"  cy="160" r="4"   fill="#7C5CFC" className={styles.nodeC} />
          <circle cx="302" cy="160" r="3"   fill="#D0BCFF" className={styles.nodeD} />
        </g>

        {/* Ring 2: near-vertical ellipse, counter-clockwise, 4 nodes */}
        <g className={styles.orbit2}>
          <ellipse cx="160" cy="160" rx="44" ry="132" fill="none" stroke="rgba(208,188,255,0.16)" strokeWidth="1" strokeDasharray="3 9" />
          <circle cx="160" cy="28"  r="4.5" fill="#D0BCFF" className={styles.nodeA} />
          <circle cx="160" cy="292" r="3"   fill="#4D8EFF" className={styles.nodeB} />
          <circle cx="204" cy="160" r="5"   fill="#ADC6FF" className={styles.nodeC} />
          <circle cx="116" cy="160" r="3.5" fill="#571BC1" className={styles.nodeD} />
        </g>

        {/* Ring 3: diagonal medium ellipse, slower clockwise, 3 nodes */}
        <g className={styles.orbit3}>
          <ellipse cx="160" cy="160" rx="106" ry="36" fill="none" stroke="rgba(124,92,252,0.14)" strokeWidth="1" strokeDasharray="2 11" />
          <circle cx="160" cy="124" r="3.5" fill="#7C5CFC" className={styles.nodeA} />
          <circle cx="266" cy="160" r="4.5" fill="#4D8EFF" className={styles.nodeB} />
          <circle cx="54"  cy="160" r="3"   fill="#ADC6FF" className={styles.nodeC} />
        </g>
      </svg>

      {/* Center glass card */}
      <div className={styles.aiCenterCard}>
        <span className={styles.psychologyIcon}>psychology</span>
      </div>

      {/* Floating badge — top right of card */}
      <svg
        className={styles.floatingBadgeTopRight}
        width="46" height="42" viewBox="0 0 46 42" fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ borderRadius: 12, border: "1px solid rgba(55,65,81,0.5)", background: "rgba(17,24,39,0.7)", backdropFilter: "blur(6px)", padding: 12 }}
      >
        <path d="M15 29C14.45 29 13.9792 28.8042 13.5875 28.4125C13.1958 28.0208 13 27.55 13 27V15C13 14.45 13.1958 13.9792 13.5875 13.5875C13.9792 13.1958 14.45 13 15 13H31C31.55 13 32.0208 13.1958 32.4125 13.5875C32.8042 13.9792 33 14.45 33 15V27C33 27.55 32.8042 28.0208 32.4125 28.4125C32.0208 28.8042 31.55 29 31 29H15V29M15 27H31V17H15V27M18.5 26L17.1 24.6L19.675 22L17.075 19.4L18.5 18L22.5 22L18.5 26V26M23 26V24H29V26H23V26" fill="#4AE176" />
      </svg>

      {/* Floating badge — bottom left of card */}
      <svg
        className={styles.floatingBadgeBottomLeft}
        width="44" height="44" viewBox="0 0 44 44" fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ borderRadius: 12, border: "1px solid rgba(55,65,81,0.5)", background: "rgba(17,24,39,0.7)", backdropFilter: "blur(6px)", padding: 12 }}
      >
        <path d="M17 27H19V22H17V27M25 27H27V17H25V27M21 27H23V24H21V27M21 22H23V20H21V22M15 31C14.45 31 13.9792 30.8042 13.5875 30.4125C13.1958 30.0208 13 29.55 13 29V15C13 14.45 13.1958 13.9792 13.5875 13.5875C13.9792 13.1958 14.45 13 15 13H29C29.55 13 30.0208 13.1958 30.4125 13.5875C30.8042 13.9792 31 14.45 31 15V29C31 29.55 30.8042 30.0208 30.4125 30.4125C30.0208 30.8042 29.55 31 29 31H15V31M15 29H29V15H15V29" fill="#D0BCFF" />
      </svg>
    </div>
  );
}

function getPasswordStrength(password: string): { level: "weak" | "medium" | "strong"; label: string } {
  if (password.length === 0) return { level: "weak", label: "Strength: Weak" };
  if (password.length < 8) return { level: "weak", label: "Strength: Weak" };
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const score = [hasUpper, hasLower, hasNumber, hasSpecial].filter(Boolean).length;
  if (score >= 3 && password.length >= 10) return { level: "strong", label: "Strength: Strong" };
  if (score >= 2) return { level: "medium", label: "Strength: Medium" };
  return { level: "weak", label: "Strength: Weak" };
}

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "", full_name: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const strength = getPasswordStrength(form.password);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/register", form);
      router.push("/login");
    } catch {
      setError("البريد الإلكتروني مسجل مسبقاً أو البيانات غير صحيحة");
    } finally {
      setLoading(false);
    }
  }

  const strengthFillClass =
    strength.level === "strong"
      ? styles.strengthFillStrong
      : strength.level === "medium"
      ? styles.strengthFillMedium
      : styles.strengthFillWeak;

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        {/* Left Panel */}
        <div className={styles.leftPanel}>
          <FloatingParticles count={45} />
          <div className={styles.decorativeBg}>
            <div className={styles.blurBlobBlue} />
            <div className={styles.blurBlobPurple} />
          </div>

          {/* Logo */}
          <div className={styles.brandingOverlay}>
            <img
              className={styles.brandingLogo}
              src="https://api.builder.io/api/v1/image/assets/TEMP/bb8b28842b0a589a9ae90f8b1524d25153e9668f?width=80"
              alt="Precize AI Logo"
            />
            <span className={styles.brandingName}>PRECIZE AI</span>
          </div>

          <div className={styles.leftContent}>
            {/* Animated AI Illustration */}
            <AIVisualization />

            {/* Heading */}
            <div className={styles.headingWrapper}>
              <p className={styles.heroHeading}>
                Join 10,000+{"\n"}candidates preparing{"\n"}smarter
              </p>
            </div>

            {/* Feature list */}
            <div className={styles.featureList}>
              {["AI-powered questions", "Real-time feedback", "Detailed reports"].map((text) => (
                <div key={text} className={styles.featureItem}>
                  <div className={styles.featureCheckCircle}>
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.875 10.2375L0 5.3625L1.6875 3.675L4.875 6.8625L11.7375 0L13.425 1.6875L4.875 10.2375V10.2375" fill="#4AE176" />
                    </svg>
                  </div>
                  <span className={styles.featureText}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className={styles.rightPanel}>
          <FloatingParticles count={25} />
          <div className={styles.formGlowBehind} />
          <div className={styles.formContainer}>
            <div className={`${styles.formHeader} ${styles.fadeIn1}`}>
              <h1 className={styles.formTitle}>Create Account</h1>
              <p className={styles.formSubtitle}>Empower your career with cinematic AI coaching.</p>
            </div>

            <form className={styles.form} onSubmit={handleRegister}>
              {/* Full Name */}
              <div className={`${styles.fieldGroup} ${styles.fadeIn2}`}>
                <label className={styles.fieldLabel}>Full Name</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon}>
                    <svg width="16" height="24" viewBox="0 0 16 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 8C6.9 8 5.95833 7.60833 5.175 6.825C4.39167 6.04167 4 5.1 4 4C4 2.9 4.39167 1.95833 5.175 1.175C5.95833 0.391667 6.9 0 8 0C9.1 0 10.0417 0.391667 10.825 1.175C11.6083 1.95833 12 2.9 12 4C12 5.1 11.6083 6.04167 10.825 6.825C10.0417 7.60833 9.1 8 8 8ZM0 16V13.2C0 12.6333 0.145833 12.1125 0.4375 11.6375C0.729167 11.1625 1.11667 10.8 1.6 10.55C2.63333 10.0333 3.68333 9.64583 4.75 9.3875C5.81667 9.12917 6.9 9 8 9C9.1 9 10.1833 9.12917 11.25 9.3875C12.3167 9.64583 13.3667 10.0333 14.4 10.55C14.8833 10.8 15.2708 11.1625 15.5625 11.6375C15.8542 12.1125 16 12.6333 16 13.2V16H0ZM2 14H14V13.2C14 13.0167 13.9542 12.85 13.8625 12.7C13.7708 12.55 13.65 12.4333 13.5 12.35C12.6 11.9 11.6917 11.5625 10.775 11.3375C9.85833 11.1125 8.93333 11 8 11C7.06667 11 6.14167 11.1125 5.225 11.3375C4.30833 11.5625 3.4 11.9 2.5 12.35C2.35 12.4333 2.22917 12.55 2.1375 12.7C2.04583 12.85 2 13.0167 2 13.2V14ZM8 6C8.55 6 9.02083 5.80417 9.4125 5.4125C9.80417 5.02083 10 4.55 10 4C10 3.45 9.80417 2.97917 9.4125 2.5875C9.02083 2.19583 8.55 2 8 2C7.45 2 6.97917 2.19583 6.5875 2.5875C6.19583 2.97917 6 3.45 6 4C6 4.55 6.19583 5.02083 6.5875 5.4125C6.97917 5.80417 7.45 6 8 6Z" fill="#8C909F" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className={styles.textInput}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className={`${styles.fieldGroup} ${styles.fadeIn3}`}>
                <label className={styles.fieldLabel}>Email Address</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon}>
                    <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H2ZM10 9L2 4V14H18V4L10 9ZM10 7L18 2H2L10 7ZM2 4V2V14V4Z" fill="#8C909F" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={styles.textInput}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className={`${styles.fieldGroup} ${styles.fadeIn4}`}>
                <label className={styles.fieldLabel}>Password</label>
                <div className={styles.inputWrapper}>
                  <span className={styles.inputIcon}>
                    <svg width="16" height="24" viewBox="0 0 16 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2 21C1.45 21 0.979167 20.8042 0.5875 20.4125C0.195833 20.0208 0 19.55 0 19V9C0 8.45 0.195833 7.97917 0.5875 7.5875C0.979167 7.19583 1.45 7 2 7H3V5C3 3.61667 3.4875 2.4375 4.4625 1.4625C5.4375 0.4875 6.61667 0 8 0C9.38333 0 10.5625 0.4875 11.5375 1.4625C12.5125 2.4375 13 3.61667 13 5V7H14C14.55 7 15.0208 7.19583 15.4125 7.5875C15.8042 7.97917 16 8.45 16 9V19C16 19.55 15.8042 20.0208 15.4125 20.4125C15.0208 20.8042 14.55 21 14 21H2ZM2 19H14V9H2V19ZM8 16C8.55 16 9.02083 15.8042 9.4125 15.4125C9.80417 15.0208 10 14.55 10 14C10 13.45 9.80417 12.9792 9.4125 12.5875C9.02083 12.1958 8.55 12 8 12C7.45 12 6.97917 12.1958 6.5875 12.5875C6.19583 12.9792 6 13.45 6 14C6 14.55 6.19583 15.0208 6.5875 15.4125C6.97917 15.8042 7.45 16 8 16ZM5 7H11V5C11 4.16667 10.7083 3.45833 10.125 2.875C9.54167 2.29167 8.83333 2 8 2C7.16667 2 6.45833 2.29167 5.875 2.875C5.29167 3.45833 5 4.16667 5 5V7Z" fill="#8C909F" />
                    </svg>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className={`${styles.textInput} ${styles.passwordInput}`}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <svg width="22" height="15" viewBox="0 0 22 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M11 12C12.25 12 13.3125 11.5625 14.1875 10.6875C15.0625 9.8125 15.5 8.75 15.5 7.5C15.5 6.25 15.0625 5.1875 14.1875 4.3125C13.3125 3.4375 12.25 3 11 3C9.75 3 8.6875 3.4375 7.8125 4.3125C6.9375 5.1875 6.5 6.25 6.5 7.5C6.5 8.75 6.9375 9.8125 7.8125 10.6875C8.6875 11.5625 9.75 12 11 12ZM11 10.2C10.25 10.2 9.6125 9.9375 9.0875 9.4125C8.5625 8.8875 8.3 8.25 8.3 7.5C8.3 6.75 8.5625 6.1125 9.0875 5.5875C9.6125 5.0625 10.25 4.8 11 4.8C11.75 4.8 12.3875 5.0625 12.9125 5.5875C13.4375 6.1125 13.7 6.75 13.7 7.5C13.7 8.25 13.4375 8.8875 12.9125 9.4125C12.3875 9.9375 11.75 10.2 11 10.2ZM11 15C8.56667 15 6.35 14.3208 4.35 12.9625C2.35 11.6042 0.9 9.78333 0 7.5C0.9 5.21667 2.35 3.39583 4.35 2.0375C6.35 0.679167 8.56667 0 11 0C13.4333 0 15.65 0.679167 17.65 2.0375C19.65 3.39583 21.1 5.21667 22 7.5C21.1 9.78333 19.65 11.6042 17.65 12.9625C15.65 14.3208 13.4333 15 11 15ZM11 13C12.8833 13 14.6125 12.5042 16.1875 11.5125C17.7625 10.5208 18.9667 9.18333 19.8 7.5C18.9667 5.81667 17.7625 4.47917 16.1875 3.4875C14.6125 2.49583 12.8833 2 11 2C9.11667 2 7.3875 2.49583 5.8125 3.4875C4.2375 4.47917 3.03333 5.81667 2.2 7.5C3.03333 9.18333 4.2375 10.5208 5.8125 11.5125C7.3875 12.5042 9.11667 13 11 13Z" fill="#8C909F" />
                    </svg>
                  </button>
                </div>

                {/* Strength indicator */}
                <div className={styles.strengthWrapper}>
                  <div className={styles.strengthBar}>
                    <div className={`${styles.strengthFill} ${strengthFillClass}`} />
                  </div>
                  <div className={styles.strengthMeta}>
                    <span className={styles.strengthLabel}>{strength.label}</span>
                    <span className={styles.strengthHint}>8+ chars</span>
                  </div>
                </div>
              </div>

              {error && <p className={styles.errorMessage}>{error}</p>}

              {/* Submit */}
              <button type="submit" disabled={loading} className={`${styles.submitButton} ${styles.fadeIn5}`}>
                <span className={styles.submitButtonText}>
                  {loading ? "Creating Account..." : "Create Account"}
                </span>
                {!loading && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.175 9H0V7H12.175L6.575 1.4L8 0L16 8L8 16L6.575 14.6L12.175 9Z" fill="#002E6A" />
                  </svg>
                )}
              </button>

              {/* Footer */}
              <div className={`${styles.formFooter} ${styles.fadeIn6}`}>
                <span className={styles.footerText}>Already have an account? </span>
                <Link href="/login" className={styles.footerLink}>Login</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

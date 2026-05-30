"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import Navbar from "@/app/components/Navbar";
import ParticlesBackground from "@/app/components/ParticlesBackground";
import styles from "./interview.module.css";

const EXPERIENCE_OPTIONS = [
  { emoji: "🎓", label: "Fresh Graduate", sub: "Entering the field", value: "0-1 years" },
  { emoji: "💼", label: "Junior", sub: "1-3 years experience", value: "1-3 years" },
  { emoji: "🚀", label: "Mid-Level", sub: "3-5 years experience", value: "3-5 years" },
  { emoji: "⭐", label: "Senior", sub: "5+ years experience", value: "5+ years" },
];

export default function InterviewPage() {
  const router = useRouter();
  const [form, setForm] = useState({ job_title: "", experience: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleStart(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/interview/start", form);
      router.push(`/interview/${res.data.id}`);
    } catch {
      setError("حصل خطأ، تأكد إنك مسجل دخول");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <ParticlesBackground />
      <Navbar />

      <main className={styles.main}>
        <div className={styles.canvas}>
          {/* Header */}
          <div className={styles.header}>
            <div className={`${styles.iconBox} ${styles.animBase} ${styles.delay0}`}>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/24429ffc32cdc9c0295c1902fcd5348b0ccd722d?width=96"
                alt="Interview Setup Icon"
              />
            </div>
            <h1 className={`${styles.pageTitle} ${styles.animBase} ${styles.delay1}`}>Set Up Your Interview</h1>
            <p className={`${styles.pageSubtitle} ${styles.animBase} ${styles.delay2}`}>Tell us about the role you&apos;re applying for</p>
          </div>

          {/* Form card */}
          <form className={styles.formCard} onSubmit={handleStart}>
            {/* Job Title */}
            <div className={`${styles.jobTitleField} ${styles.animBase} ${styles.delay3}`}>
              <label className={styles.fieldLabel} htmlFor="job-title">Job Title</label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>
                  <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 19C1.45 19 0.979167 18.8042 0.5875 18.4125C0.195833 18.0208 0 17.55 0 17V6C0 5.45 0.195833 4.97917 0.5875 4.5875C0.979167 4.19583 1.45 4 2 4H6V2C6 1.45 6.19583 0.979167 6.5875 0.5875C6.97917 0.195833 7.45 0 8 0H12C12.55 0 13.0208 0.195833 13.4125 0.5875C13.8042 0.979167 14 1.45 14 2V4H18C18.55 4 19.0208 4.19583 19.4125 4.5875C19.8042 4.97917 20 5.45 20 6V17C20 17.55 19.8042 18.0208 19.4125 18.4125C19.0208 18.8042 18.55 19 18 19H2ZM2 17H18V6H2V17ZM8 4H12V2H8V4ZM2 17V6V17Z" fill="#8C909F"/>
                  </svg>
                </span>
                <input
                  id="job-title"
                  type="text"
                  placeholder="Python Developer, Product Manager..."
                  value={form.job_title}
                  onChange={(e) => setForm({ ...form, job_title: e.target.value })}
                  className={styles.jobTitleInput}
                  required
                />
              </div>
            </div>

            {/* Experience Level */}
            <div className={`${styles.experienceField} ${styles.animBase} ${styles.delay4}`}>
              <span className={styles.fieldLabel}>Experience Level</span>
              <div className={styles.experienceGrid}>
                {EXPERIENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`${styles.experienceBtn} ${form.experience === opt.value ? styles.experienceBtnSelected : ""}`}
                    onClick={() => setForm({ ...form, experience: opt.value })}
                  >
                    <span className={styles.experienceEmoji}>{opt.emoji}</span>
                    <div className={styles.experienceBtnText}>
                      <span className={styles.experienceBtnTitle}>{opt.label}</span>
                      <span className={styles.experienceBtnSub}>{opt.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* OR divider */}
            <div className={`${styles.orDivider} ${styles.animBase} ${styles.delay5}`}>OR</div>

            {/* CV Upload */}
            <Link href="/upload" className={`${styles.cvUploadArea} ${styles.animBase} ${styles.delay6}`}>
              <svg width="48" height="54" viewBox="0 0 48 54" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="48" height="54" rx="24" fill="#25293A"/>
                <path d="M18 36H30V33H18V36ZM18 30H30V27H18V30ZM15 42C14.175 42 13.4688 41.7062 12.8813 41.1187C12.2938 40.5312 12 39.825 12 39V15C12 14.175 12.2938 13.4688 12.8813 12.8813C13.4688 12.2938 14.175 12 15 12H27L36 21V39C36 39.825 35.7062 40.5312 35.1187 41.1187C34.5312 41.7062 33.825 42 33 42H15ZM25.5 22.5V15H15V39H33V22.5H25.5ZM15 15V22.5V15V22.5V39V15Z" fill="#ADC6FF"/>
              </svg>
              <p className={styles.cvUploadTitle}>Upload your CV for personalized questions</p>
              <p className={styles.cvUploadSub}>PDF, DOCX up to 10MB</p>
            </Link>

            {/* CTA */}
            <div className={`${styles.ctaSection} ${styles.animBase} ${styles.delay7}`}>
              {error && <p className={styles.errorMsg}>{error}</p>}
              <button type="submit" className={styles.startBtn} disabled={loading}>
                {loading ? "Preparing..." : "Start Interview"}
                {!loading && (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.175 9H0V7H12.175L6.575 1.4L8 0L16 8L8 16L6.575 14.6L12.175 9Z" fill="#00285D"/>
                  </svg>
                )}
              </button>
              <div className={styles.securityNote}>
                <svg width="10" height="13" viewBox="0 0 10 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.16667 12.25C0.845833 12.25 0.571181 12.1358 0.342708 11.9073C0.114236 11.6788 0 11.4042 0 11.0833V5.25C0 4.92917 0.114236 4.65451 0.342708 4.42604C0.571181 4.19757 0.845833 4.08333 1.16667 4.08333H1.75V2.91667C1.75 2.10972 2.03438 1.42188 2.60313 0.853125C3.17188 0.284375 3.85972 0 4.66667 0C5.47361 0 6.16146 0.284375 6.73021 0.853125C7.29896 1.42188 7.58333 2.10972 7.58333 2.91667V4.08333H8.16667C8.4875 4.08333 8.76215 4.19757 8.99063 4.42604C9.2191 4.65451 9.33333 4.92917 9.33333 5.25V11.0833C9.33333 11.4042 9.2191 11.6788 8.99063 11.9073C8.76215 12.1358 8.4875 12.25 8.16667 12.25H1.16667ZM1.16667 11.0833H8.16667V5.25H1.16667V11.0833ZM4.66667 9.33333C4.9875 9.33333 5.26215 9.2191 5.49062 8.99063C5.7191 8.76215 5.83333 8.4875 5.83333 8.16667C5.83333 7.84583 5.7191 7.57118 5.49062 7.34271C5.26215 7.11424 4.9875 7 4.66667 7C4.34583 7 4.07118 7.11424 3.84271 7.34271C3.61424 7.57118 3.5 7.84583 3.5 8.16667C3.5 8.4875 3.61424 8.76215 3.84271 8.99063C4.07118 9.2191 4.34583 9.33333 4.66667 9.33333ZM2.91667 4.08333H6.41667V2.91667C6.41667 2.43056 6.24653 2.01736 5.90625 1.67708C5.56597 1.33681 5.15278 1.16667 4.66667 1.16667C4.18056 1.16667 3.76736 1.33681 3.42708 1.67708C3.08681 2.01736 2.91667 2.43056 2.91667 2.91667V4.08333ZM1.16667 11.0833V5.25V11.0833Z" fill="#C2C6D6"/>
                </svg>
                Your data is processed securely and privately by AI.
              </div>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <span className={styles.footerBrandName}>PRECIZE AI</span>
            <span className={styles.footerBrandTagline}>© 2024 PRECIZE AI. Cinematic technical career advancement.</span>
          </div>
          <div className={styles.footerCol}>
            <span className={styles.footerColHeader}>Product</span>
            <a href="#" className={styles.footerLink}>Pricing</a>
            <a href="#" className={styles.footerLink}>Features</a>
          </div>
          <div className={styles.footerCol}>
            <span className={styles.footerColHeader}>Legal</span>
            <a href="#" className={styles.footerLink}>Privacy</a>
            <a href="#" className={styles.footerLink}>Terms</a>
          </div>
          <div className={styles.footerCol}>
            <span className={styles.footerColHeader}>Connect</span>
            <div className={styles.footerIcons}>
              <a href="#" className={styles.footerLink} aria-label="Website">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20ZM9 17.95V16C8.45 16 7.97917 15.8042 7.5875 15.4125C7.19583 15.0208 7 14.55 7 14V13L2.2 8.2C2.15 8.5 2.10417 8.8 2.0625 9.1C2.02083 9.4 2 9.7 2 10C2 12.0167 2.6625 13.7833 3.9875 15.3C5.3125 16.8167 6.98333 17.7 9 17.95ZM15.9 15.4C16.5833 14.65 17.1042 13.8125 17.4625 12.8875C17.8208 11.9625 18 11 18 10C18 8.36667 17.5458 6.875 16.6375 5.525C15.7292 4.175 14.5167 3.2 13 2.6V3C13 3.55 12.8042 4.02083 12.4125 4.4125C12.0208 4.80417 11.55 5 11 5H9V7C9 7.28333 8.90417 7.52083 8.7125 7.7125C8.52083 7.90417 8.28333 8 8 8H6V10H12C12.2833 10 12.5208 10.0958 12.7125 10.2875C12.9042 10.4792 13 10.7167 13 11V14H14C14.4333 14 14.825 14.1292 15.175 14.3875C15.525 14.6458 15.7667 14.9833 15.9 15.4Z" fill="#C2C6D6"/>
                </svg>
              </a>
              <a href="#" className={styles.footerLink} aria-label="Email">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H2ZM10 9L2 4V14H18V4L10 9ZM10 7L18 2H2L10 7ZM2 4V2V4V14V4Z" fill="#C2C6D6"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

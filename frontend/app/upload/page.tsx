"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Navbar from "@/app/components/Navbar";
import styles from "./upload.module.css";

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("job_title", jobTitle);

      const res = await api.post("/api/cv/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      router.push(`/interview/${res.data.session_id}`);
    } catch {
      setError("Upload failed. Please ensure your CV is in PDF format.");
    } finally {
      setLoading(false);
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.type === "application/pdf") {
      setFile(dropped);
    }
  }

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.main}>
          {/* Page header */}
          <div className={styles.pageHeader}>
            <h1 className={styles.pageHeading}>Upload Your CV</h1>
            <p className={styles.pageSubheading}>
              We&apos;ll analyze it and create personalized interview questions based on your unique career path and technical stack.
            </p>
          </div>

          {/* Two-column grid */}
          <div className={styles.contentGrid}>
            {/* Left: inputs & upload */}
            <div className={styles.leftColumn}>
              {/* Target role card */}
              <div className={styles.jobTitleCard}>
                <span className={styles.fieldLabel}>Target Role</span>
                <div className={styles.inputWrapper}>
                  <svg className={styles.inputIcon} width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true">
                    <path d="M2 19C1.45 19 0.979167 18.8042 0.5875 18.4125C0.195833 18.0208 0 17.55 0 17V6C0 5.45 0.195833 4.97917 0.5875 4.5875C0.979167 4.19583 1.45 4 2 4H6V2C6 1.45 6.19583 0.979167 6.5875 0.5875C6.97917 0.195833 7.45 0 8 0H12C12.55 0 13.0208 0.195833 13.4125 0.5875C13.8042 0.979167 14 1.45 14 2V4H18C18.55 4 19.0208 4.19583 19.4125 4.5875C19.8042 4.97917 20 5.45 20 6V17C20 17.55 19.8042 18.0208 19.4125 18.4125C19.0208 18.8042 18.55 19 18 19H2ZM2 17H18V6H2V17ZM8 4H12V2H8V4ZM2 17V6V17Z" fill="#8C909F" />
                  </svg>
                  <input
                    type="text"
                    placeholder="e.g. Senior Full Stack Engineer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className={styles.roleInput}
                    required
                  />
                </div>
              </div>

              {/* Drag & drop upload zone */}
              <form
                className={`${styles.dropZone} ${dragging ? styles.dropZoneActive : ""}`}
                onSubmit={handleUpload}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className={styles.hiddenInput}
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
                <div className={styles.dropZoneContent}>
                  <div className={styles.docIconCircle}>
                    <svg width="24" height="30" viewBox="0 0 24 30" fill="none" aria-hidden="true">
                      <path d="M6 24H18V21H6V24ZM6 18H18V15H6V18ZM3 30C2.175 30 1.46875 29.7062 0.88125 29.1187C0.29375 28.5312 0 27.825 0 27V3C0 2.175 0.29375 1.46875 0.88125 0.88125C1.46875 0.29375 2.175 0 3 0H15L24 9V27C24 27.825 23.7062 28.5312 23.1187 29.1187C22.5312 29.7062 21.825 30 21 30H3ZM13.5 10.5V3H3V27H21V10.5H13.5ZM3 3V10.5V3V10.5V27V3Z" fill="#ADC6FF" />
                    </svg>
                  </div>

                  <h3 className={styles.dropZoneTitle}>
                    {file ? file.name : "Drag & drop your CV here"}
                  </h3>

                  <p className={styles.dropZoneHint}>
                    or <span className={styles.browseLink}>click to browse</span> your files
                  </p>

                  <div className={styles.constraintBadges}>
                    <span className={styles.constraintBadge}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M5.01667 8.51667L9.12917 4.40417L8.3125 3.5875L5.01667 6.88333L3.35417 5.22083L2.5375 6.0375L5.01667 8.51667ZM5.83333 11.6667C5.02639 11.6667 4.26806 11.5135 3.55833 11.2073C2.84861 10.901 2.23125 10.4854 1.70625 9.96042C1.18125 9.43542 0.765625 8.81806 0.459375 8.10833C0.153125 7.39861 0 6.64028 0 5.83333C0 5.02639 0.153125 4.26806 0.459375 3.55833C0.765625 2.84861 1.18125 2.23125 1.70625 1.70625C2.23125 1.18125 2.84861 0.765625 3.55833 0.459375C4.26806 0.153125 5.02639 0 5.83333 0C6.64028 0 7.39861 0.153125 8.10833 0.459375C8.81806 0.765625 9.43542 1.18125 9.96042 1.70625C10.4854 2.23125 10.901 2.84861 11.2073 3.55833C11.5135 4.26806 11.6667 5.02639 11.6667 5.83333C11.6667 6.64028 11.5135 7.39861 11.2073 8.10833C10.901 8.81806 10.4854 9.43542 9.96042 9.96042C9.43542 10.4854 8.81806 10.901 8.10833 11.2073C7.39861 11.5135 6.64028 11.6667 5.83333 11.6667ZM5.83333 10.5C7.13611 10.5 8.23958 10.0479 9.14375 9.14375C10.0479 8.23958 10.5 7.13611 10.5 5.83333C10.5 4.53056 10.0479 3.42708 9.14375 2.52292C8.23958 1.61875 7.13611 1.16667 5.83333 1.16667C4.53056 1.16667 3.42708 1.61875 2.52292 2.52292C1.61875 3.42708 1.16667 4.53056 1.16667 5.83333C1.16667 7.13611 1.61875 8.23958 2.52292 9.14375C3.42708 10.0479 4.53056 10.5 5.83333 10.5Z" fill="#DEE1F7" />
                      </svg>
                      PDF ONLY
                    </span>
                    <span className={styles.constraintBadge}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M5.25 8.75H6.41667V5.25H5.25V8.75ZM5.83333 4.08333C5.99861 4.08333 6.13715 4.02743 6.24896 3.91563C6.36076 3.80382 6.41667 3.66528 6.41667 3.5C6.41667 3.33472 6.36076 3.19618 6.24896 3.08437C6.13715 2.97257 5.99861 2.91667 5.83333 2.91667C5.66806 2.91667 5.52951 2.97257 5.41771 3.08437C5.3059 3.19618 5.25 3.33472 5.25 3.5C5.25 3.66528 5.3059 3.80382 5.41771 3.91563C5.52951 4.02743 5.66806 4.08333 5.83333 4.08333ZM5.83333 11.6667C5.02639 11.6667 4.26806 11.5135 3.55833 11.2073C2.84861 10.901 2.23125 10.4854 1.70625 9.96042C1.18125 9.43542 0.765625 8.81806 0.459375 8.10833C0.153125 7.39861 0 6.64028 0 5.83333C0 5.02639 0.153125 4.26806 0.459375 3.55833C0.765625 2.84861 1.18125 2.23125 1.70625 1.70625C2.23125 1.18125 2.84861 0.765625 3.55833 0.459375C4.26806 0.153125 5.02639 0 5.83333 0C6.64028 0 7.39861 0.153125 8.10833 0.459375C8.81806 0.765625 9.43542 1.18125 9.96042 1.70625C10.4854 2.23125 10.901 2.84861 11.2073 3.55833C11.5135 4.26806 11.6667 5.02639 11.6667 5.83333C11.6667 6.64028 11.5135 7.39861 11.2073 8.10833C10.901 8.81806 10.4854 9.43542 9.96042 9.96042C9.43542 10.4854 8.81806 10.901 8.10833 11.2073C7.39861 11.5135 6.64028 11.6667 5.83333 11.6667ZM5.83333 10.5C7.13611 10.5 8.23958 10.0479 9.14375 9.14375C10.0479 8.23958 10.5 7.13611 10.5 5.83333C10.5 4.53056 10.0479 3.42708 9.14375 2.52292C8.23958 1.61875 7.13611 1.16667 5.83333 1.16667C4.53056 1.16667 3.42708 1.61875 2.52292 2.52292C1.61875 3.42708 1.16667 4.53056 1.16667 5.83333C1.16667 7.13611 1.61875 8.23958 2.52292 9.14375C3.42708 10.0479 4.53056 10.5 5.83333 10.5Z" fill="#DEE1F7" />
                      </svg>
                      MAX 10MB
                    </span>
                  </div>

                  {error && <p className={styles.errorMessage}>{error}</p>}

                  {file && jobTitle && (
                    <button
                      type="submit"
                      disabled={loading}
                      className={styles.analyzeBtn}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {loading ? "Analyzing..." : "Analyze CV & Start Interview"}
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Right: contextual feedback panel */}
            <div className={styles.rightColumn}>
              <div className={styles.previewPanel}>
                {loading ? (
                  <div className={styles.analyzingState}>
                    <div className={styles.spinner} />
                    <p className={styles.analyzingLabel}>Analyzing your CV...</p>
                  </div>
                ) : (
                  <>
                    <div className={styles.previewIconWrapper}>
                      <svg width="44" height="30" viewBox="0 0 44 30" fill="none" aria-hidden="true">
                        <path d="M22 24C24.5 24 26.625 23.125 28.375 21.375C30.125 19.625 31 17.5 31 15C31 12.5 30.125 10.375 28.375 8.625C26.625 6.875 24.5 6 22 6C19.5 6 17.375 6.875 15.625 8.625C13.875 10.375 13 12.5 13 15C13 17.5 13.875 19.625 15.625 21.375C17.375 23.125 19.5 24 22 24ZM22 20.4C20.5 20.4 19.225 19.875 18.175 18.825C17.125 17.775 16.6 16.5 16.6 15C16.6 13.5 17.125 12.225 18.175 11.175C19.225 10.125 20.5 9.6 22 9.6C23.5 9.6 24.775 10.125 25.825 11.175C26.875 12.225 27.4 13.5 27.4 15C27.4 16.5 26.875 17.775 25.825 18.825C24.775 19.875 23.5 20.4 22 20.4ZM22 30C17.1333 30 12.7 28.6417 8.7 25.925C4.7 23.2083 1.8 19.5667 0 15C1.8 10.4333 4.7 6.79167 8.7 4.075C12.7 1.35833 17.1333 0 22 0C26.8667 0 31.3 1.35833 35.3 4.075C39.3 6.79167 42.2 10.4333 44 15C42.2 19.5667 39.3 23.2083 35.3 25.925C31.3 28.6417 26.8667 30 22 30ZM22 26C25.7667 26 29.225 25.0083 32.375 23.025C35.525 21.0417 37.9333 18.3667 39.6 15C37.9333 11.6333 35.525 8.95833 32.375 6.975C29.225 4.99167 25.7667 4 22 4C18.2333 4 14.775 4.99167 11.625 6.975C8.475 8.95833 6.06667 11.6333 4.4 15C6.06667 18.3667 8.475 21.0417 11.625 23.025C14.775 25.0083 18.2333 26 22 26Z" fill="#8C909F" />
                      </svg>
                    </div>
                    <p className={styles.previewPlaceholderText}>
                      Upload your CV to see the AI analysis and technical profile generation here.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <span className={styles.footerBrandName}>PRECIZE AI</span>
              <p className={styles.footerTagline}>© 2024 PRECIZE AI. Cinematic technical career advancement.</p>
            </div>
            <div className={styles.footerCol}>
              <h4 className={styles.footerColHeading}>Platform</h4>
              <a href="#" className={styles.footerLink}>Product</a>
              <a href="#" className={styles.footerLink}>Company</a>
            </div>
            <div className={styles.footerCol}>
              <h4 className={styles.footerColHeading}>Support</h4>
              <a href="#" className={styles.footerLink}>Legal</a>
              <a href="#" className={styles.footerLink}>Privacy</a>
            </div>
            <div className={styles.footerCol}>
              <h4 className={styles.footerColHeading}>Connect</h4>
              <a href="#" className={styles.footerLink}>Twitter</a>
              <a href="#" className={styles.footerLink}>LinkedIn</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

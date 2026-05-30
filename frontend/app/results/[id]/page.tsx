"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import styles from "./results.module.css";

interface Question {
  id: string;
  text: string;
  score: number | null;
  feedback: string | null;
  answer: string | null;
}

interface Session {
  id: string;
  job_title: string;
  experience: string;
  status: string;
  questions: Question[];
}

const RING_RADIUS = 134.4;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ResultsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    api.get(`/api/interview/session/${id}`).then((res) => {
      setSession(res.data);
    });
  }, [id]);

  const handleDownload = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/interview/session/${id}/report`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `interview_report.pdf`;
    a.click();
  };

  const toggleCard = (qId: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(qId) ? next.delete(qId) : next.add(qId);
      return next;
    });
  };

  if (!session) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingWrapper}>
          <p className={styles.loadingText}>Loading results...</p>
        </div>
      </div>
    );
  }

  const answeredQuestions = session.questions.filter((q) => q.score !== null);
  const totalScore =
    answeredQuestions.length > 0
      ? answeredQuestions.reduce((sum, q) => sum + (q.score || 0), 0) /
        answeredQuestions.length
      : 0;
  const roundedScore = Math.round(totalScore * 10) / 10;
  const completionPct =
    session.questions.length > 0
      ? Math.round((answeredQuestions.length / session.questions.length) * 100)
      : 0;

  const dashOffset = CIRCUMFERENCE * (1 - roundedScore / 10);

  const scoreTitle =
    roundedScore >= 8.5
      ? "Excellent! 🎉"
      : roundedScore >= 7
      ? "Great! 👍"
      : roundedScore >= 5
      ? "Good, room to improve 💪"
      : "Needs more practice 📚";

  const depthLabel =
    roundedScore >= 8 ? "High" : roundedScore >= 6 ? "Medium" : "Low";

  const depthSubtext =
    roundedScore >= 8
      ? "Top 5% of candidates"
      : roundedScore >= 6
      ? "Top 25% of candidates"
      : "Keep practicing";

  const getScoreBadgeClass = (score: number) =>
    score >= 7 ? styles.badgeGreen : styles.badgePurple;

  return (
    <div className={styles.page}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navLogo}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="19" stroke="#ADC6FF" strokeWidth="2" fill="none" />
              <circle cx="20" cy="20" r="6" fill="#ADC6FF" />
            </svg>
            <span className={styles.logoText}>InterAI</span>
          </div>
          <div className={styles.navActions}>
            <button
              className={styles.loginBtn}
              onClick={() => {
                localStorage.removeItem("token");
                router.push("/");
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className={styles.main}>
        {/* Hero Score Section */}
        <section className={styles.heroSection}>
          <div className={styles.scoreRingWrapper}>
            <svg width="320" height="320" viewBox="0 0 320 320" fill="none">
              <circle
                cx="160"
                cy="160"
                r={RING_RADIUS}
                stroke="#2F3445"
                strokeWidth="25.6"
                fill="none"
              />
              <circle
                cx="160"
                cy="160"
                r={RING_RADIUS}
                stroke="#4AE176"
                strokeWidth="25.6"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 160 160)"
                style={{ filter: "drop-shadow(0 0 15px rgba(74, 225, 118, 0.4))" }}
              />
            </svg>
            <div className={styles.scoreCenter}>
              <span className={styles.scoreNumber}>{roundedScore}</span>
              <span className={styles.scoreLabel}>SCORE</span>
            </div>
          </div>
          <h1 className={styles.scoreTitle}>{scoreTitle}</h1>
          <p className={styles.scoreSubtitle}>
            You&apos;ve successfully completed the{" "}
            <span className={styles.highlightText}>{session.job_title}</span>{" "}
            technical assessment.
          </p>
        </section>

        {/* Stats Bento Grid */}
        <div className={styles.statsGrid}>
          {/* Questions Answered */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconBlue}>
                <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                  <path
                    d="M3.55 15.075L0 11.525L1.4 10.125L3.525 12.25L7.775 8L9.175 9.425L3.55 15.075ZM3.55 7.075L0 3.525L1.4 2.125L3.525 4.25L7.775 0L9.175 1.425L3.55 7.075ZM11 13.075V11.075H20V13.075H11ZM11 5.075V3.075H20V5.075H11Z"
                    fill="#ADC6FF"
                  />
                </svg>
              </div>
              <span className={styles.statLabel}>Questions Answered</span>
            </div>
            <div className={styles.statValue}>
              {answeredQuestions.length} / {session.questions.length}
            </div>
            <div className={styles.statSubtextGreen}>{completionPct}% Completion</div>
          </div>

          {/* Avg Technical Depth */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconGreen}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M1.4 12L0 10.6L7.4 3.15L11.4 7.15L16.6 2H14V0H20V6H18V3.4L11.4 10L7.4 6L1.4 12Z"
                    fill="#4AE176"
                  />
                </svg>
              </div>
              <span className={styles.statLabel}>Avg. Technical Depth</span>
            </div>
            <div className={styles.statValue}>
              {depthLabel} ({roundedScore})
            </div>
            <div className={styles.statSubtextGreen}>{depthSubtext}</div>
          </div>

          {/* Time Taken */}
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <div className={styles.statIconPurple}>
                <svg width="18" height="21" viewBox="0 0 18 21" fill="none">
                  <path
                    d="M6 2V0H12V2H6ZM8 13H10V7H8V13ZM9 21C7.76667 21 6.60417 20.7625 5.5125 20.2875C4.42083 19.8125 3.46667 19.1667 2.65 18.35C1.83333 17.5333 1.1875 16.5792 0.7125 15.4875C0.2375 14.3958 0 13.2333 0 12C0 10.7667 0.2375 9.60417 0.7125 8.5125C1.1875 7.42083 1.83333 6.46667 2.65 5.65C3.46667 4.83333 4.42083 4.1875 5.5125 3.7125C6.60417 3.2375 7.76667 3 9 3C10.0333 3 11.025 3.16667 11.975 3.5C12.925 3.83333 13.8167 4.31667 14.65 4.95L16.05 3.55L17.45 4.95L16.05 6.35C16.6833 7.18333 17.1667 8.075 17.5 9.025C17.8333 9.975 18 10.9667 18 12C18 13.2333 17.7625 14.3958 17.2875 15.4875C16.8125 16.5792 16.1667 17.5333 15.35 18.35C14.5333 19.1667 13.5792 19.8125 12.4875 20.2875C11.3958 20.7625 10.2333 21 9 21ZM9 19C10.9333 19 12.5833 18.3167 13.95 16.95C15.3167 15.5833 16 13.9333 16 12C16 10.0667 15.3167 8.41667 13.95 7.05C12.5833 5.68333 10.9333 5 9 5C7.06667 5 5.41667 5.68333 4.05 7.05C2.68333 8.41667 2 10.0667 2 12C2 13.9333 2.68333 15.5833 4.05 16.95C5.41667 18.3167 7.06667 19 9 19Z"
                    fill="#D0BCFF"
                  />
                </svg>
              </div>
              <span className={styles.statLabel}>Time Taken</span>
            </div>
            <div className={styles.statValue}>—</div>
            <div className={styles.statSubtext}>System limit: 45m</div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <section className={styles.analysisSection}>
          <div className={styles.analysisHeading}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M4 14H6V9H4V14ZM12 14H14V4H12V14ZM8 14H10V11H8V14ZM8 9H10V7H8V9ZM2 18C1.45 18 0.979167 17.8042 0.5875 17.4125C0.195833 17.0208 0 16.55 0 16V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H16C16.55 0 17.0208 0.195833 17.4125 0.5875C17.8042 0.979167 18 1.45 18 2V16C18 16.55 17.8042 17.0208 17.4125 17.4125C17.0208 17.8042 16.55 18 16 18H2ZM2 16H16V2H2V16ZM2 2V16V2Z"
                fill="#ADC6FF"
              />
            </svg>
            <h2>Detailed Analysis</h2>
          </div>

          <div className={styles.questionList}>
            {session.questions.map((q, index) => {
              const isExpanded = expanded.has(q.id);
              const score = q.score ?? 0;
              const hasContent = q.feedback || q.answer;
              return (
                <div key={q.id} className={styles.questionCard}>
                  <button
                    className={styles.questionHeader}
                    onClick={() => hasContent && toggleCard(q.id)}
                    style={{ cursor: hasContent ? "pointer" : "default" }}
                  >
                    <div className={styles.questionLeft}>
                      <span className={styles.questionNumber}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={styles.questionTitle}>{q.text}</span>
                    </div>
                    <div className={styles.questionRight}>
                      {q.score !== null ? (
                        <span className={`${styles.scoreBadge} ${getScoreBadgeClass(score)}`}>
                          {score.toFixed(1)} / 10
                        </span>
                      ) : (
                        <span className={styles.scoreBadgeNone}>N/A</span>
                      )}
                      {hasContent && (
                        <svg
                          className={`${styles.chevron} ${isExpanded ? styles.chevronOpen : ""}`}
                          width="12"
                          height="8"
                          viewBox="0 0 12 8"
                          fill="none"
                        >
                          <path
                            d="M6 7.4L0 1.4L1.4 0L6 4.6L10.6 0L12 1.4L6 7.4Z"
                            fill="#DEE1F7"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                  {isExpanded && hasContent && (
                    <div className={styles.questionBody}>
                      <div className={styles.questionBodyInner}>
                        {q.feedback && (
                          <p className={styles.feedbackText}>{q.feedback}</p>
                        )}
                        {q.answer && (
                          <div className={styles.answerBlock}>
                            <span className={styles.answerLabel}>Your answer</span>
                            <p className={styles.answerText}>{q.answer}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions */}
        <div className={styles.actionsSection}>
          <button className={styles.downloadBtn} onClick={handleDownload}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 12L3 7L4.4 5.55L7 8.15V0H9V8.15L11.6 5.55L13 7L8 12ZM2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14V11H2V14H14V11H16V14C16 14.55 15.8042 15.0208 15.4125 15.4125C15.0208 15.8042 14.55 16 14 16H2Z"
                fill="#003915"
              />
            </svg>
            Download PDF Report
          </button>
          <button className={styles.newInterviewBtn} onClick={() => router.push("/interview")}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M6 8H0V6H6V0H8V6H14V8H8V14H6V8Z" fill="#002E6A" />
            </svg>
            Start New Interview
          </button>
          <button className={styles.homeBtn} onClick={() => router.push("/")}>
            <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
              <path
                d="M2 16H5V10H11V16H14V7L8 2.5L2 7V16ZM0 18V6L8 0L16 6V18H9V12H7V18H0Z"
                fill="#DEE1F7"
              />
            </svg>
            Back to Home
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogoRow}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="#ADC6FF" strokeWidth="2" fill="none" />
                <circle cx="16" cy="16" r="5" fill="#ADC6FF" />
              </svg>
              <span className={styles.footerLogoText}>PRECIZE AI</span>
            </div>
            <p className={styles.footerCopyright}>
              © 2024 PRECIZE AI. Cinematic technical career advancement.
            </p>
          </div>
          <div className={styles.footerColumn}>
            <h5 className={styles.footerColumnTitle}>Product</h5>
            <ul className={styles.footerLinks}>
              <li>Platform</li>
              <li>Pricing</li>
              <li>Enterprise</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h5 className={styles.footerColumnTitle}>Company</h5>
            <ul className={styles.footerLinks}>
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h5 className={styles.footerColumnTitle}>Connect</h5>
            <div className={styles.footerSocial}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20ZM9 17.95V16C8.45 16 7.97917 15.8042 7.5875 15.4125C7.19583 15.0208 7 14.55 7 14V13L2.2 8.2C2.15 8.5 2.10417 8.8 2.0625 9.1C2.02083 9.4 2 9.7 2 10C2 12.0167 2.6625 13.7833 3.9875 15.3C5.3125 16.8167 6.98333 17.7 9 17.95ZM15.9 15.4C16.5833 14.65 17.1042 13.8125 17.4625 12.8875C17.8208 11.9625 18 11 18 10C18 8.36667 17.5458 6.875 16.6375 5.525C15.7292 4.175 14.5167 3.2 13 2.6V3C13 3.55 12.8042 4.02083 12.4125 4.4125C12.0208 4.80417 11.55 5 11 5H9V7C9 7.28333 8.90417 7.52083 8.7125 7.7125C8.52083 7.90417 8.28333 8 8 8H6V10H12C12.2833 10 12.5208 10.0958 12.7125 10.2875C12.9042 10.4792 13 10.7167 13 11V14H14C14.4333 14 14.825 14.1292 15.175 14.3875C15.525 14.6458 15.7667 14.9833 15.9 15.4Z"
                  fill="#C2C6D6"
                />
              </svg>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10V11.45C20 12.4333 19.6625 13.2708 18.9875 13.9625C18.3125 14.6542 17.4833 15 16.5 15C15.9167 15 15.3667 14.875 14.85 14.625C14.3333 14.375 13.9 14.0167 13.55 13.55C13.0667 14.0333 12.5208 14.3958 11.9125 14.6375C11.3042 14.8792 10.6667 15 10 15C8.61667 15 7.4375 14.5125 6.4625 13.5375C5.4875 12.5625 5 11.3833 5 10C5 8.61667 5.4875 7.4375 6.4625 6.4625C7.4375 5.4875 8.61667 5 10 5C11.3833 5 12.5625 5.4875 13.5375 6.4625C14.5125 7.4375 15 8.61667 15 10V11.45C15 11.8833 15.1417 12.25 15.425 12.55C15.7083 12.85 16.0667 13 16.5 13C16.9333 13 17.2917 12.85 17.575 12.55C17.8583 12.25 18 11.8833 18 11.45V10C18 7.76667 17.225 5.875 15.675 4.325C14.125 2.775 12.2333 2 10 2C7.76667 2 5.875 2.775 4.325 4.325C2.775 5.875 2 7.76667 2 10C2 12.2333 2.775 14.125 4.325 15.675C5.875 17.225 7.76667 18 10 18H15V20H10ZM10 13C10.8333 13 11.5417 12.7083 12.125 12.125C12.7083 11.5417 13 10.8333 13 10C13 9.16667 12.7083 8.45833 12.125 7.875C11.5417 7.29167 10.8333 7 10 7C9.16667 7 8.45833 7.29167 7.875 7.875C7.29167 8.45833 7 9.16667 7 10C7 10.8333 7.29167 11.5417 7.875 12.125C8.45833 12.7083 9.16667 13 10 13Z"
                  fill="#C2C6D6"
                />
              </svg>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

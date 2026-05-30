"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import VoiceRecorder from "@/app/components/VoiceRecorder";
import styles from "../interview.module.css";

interface Question {
  id: string;
  text: string;
  score: number | null;
  feedback: string | null;
  tags?: string[];
}

interface Session {
  id: string;
  job_title: string;
  experience: string;
  status: string;
  questions: Question[];
}

interface EvalResult {
  score: number;
  feedback: string;
  strengths?: string | string[];
  improvement?: string | string[];
}

export default function InterviewSessionPage() {
  const { id } = useParams();
  const router = useRouter();
  const [session, setSession] = useState<Session | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<EvalResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<"EN" | "AR">("EN");

  useEffect(() => {
    api.get(`/api/interview/session/${id}`).then((res) => {
      setSession(res.data);
    });
  }, [id]);

  async function handleSubmit() {
    if (!session) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await api.post("/api/interview/answer", {
        question_id: session.questions[currentIndex].id,
        answer,
      });
      setResult(res.data);
    } finally {
      setLoading(false);
    }
  }

  function handleNext() {
    if (!session) return;
    if (currentIndex + 1 < session.questions.length) {
      setCurrentIndex(currentIndex + 1);
      setAnswer("");
      setResult(null);
    } else {
      router.push(`/results/${id}`);
    }
  }

  if (!session) {
    return (
      <div className={styles.sessionPage}>
        <div className={styles.sessionLoadingState}>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  const question = session.questions[currentIndex];
  const totalQuestions = session.questions.length;
  const progressPercent = Math.round((currentIndex / totalQuestions) * 100);
  const scorePercent = result ? Math.min(100, Math.round(result.score * 10)) : 0;
  const circumference = 2 * Math.PI * 88;
  const strokeDashoffset = circumference * (1 - scorePercent / 100);

  const strengthsList = result?.strengths
    ? Array.isArray(result.strengths)
      ? result.strengths
      : [result.strengths]
    : [];
  const improvementList = result?.improvement
    ? Array.isArray(result.improvement)
      ? result.improvement
      : [result.improvement]
    : [];

  const questionTags = question.tags?.length ? question.tags : ["Architecture", "System Design"];

  return (
    <div className={styles.sessionPage}>
      {/* Top Navigation */}
      <nav className={styles.sessionNav}>
        <div className={styles.sessionNavInner}>
          <div className={styles.navLeft}>
            <span className={styles.navBrand}>InterAI</span>
            <div className={styles.navProgress}>
              <div className={styles.navProgressLabels}>
                <span className={styles.navProgressText}>
                  Question {currentIndex + 1} of {totalQuestions}
                </span>
                <span className={styles.navProgressText}>{progressPercent}% Complete</span>
              </div>
              <div className={styles.navProgressBar}>
                <div
                  className={styles.navProgressFill}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
          <div className={styles.navRight}>
            <div className={styles.navSessionInfo}>
              <span className={styles.navJobTitle}>{session.job_title}</span>
              <span className={styles.navSessionType}>Technical Interview Session</span>
            </div>
            <button
              className={styles.navCloseBtn}
              onClick={() => {
                localStorage.removeItem("token");
                router.push("/");
              }}
            >
              Logout
            </button>
            <button className={styles.navCloseBtn} onClick={() => router.push("/")}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1.4 14L0 12.6L5.6 7L0 1.4L1.4 0L7 5.6L12.6 0L14 1.4L8.4 7L14 12.6L12.6 14L7 8.4L1.4 14Z"
                  fill="#C2C6D6"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Grid */}
      <main className={styles.sessionContent}>
        {/* LEFT: AI Area */}
        <div className={styles.aiColumn}>
          {/* AI Workspace */}
          <div className={styles.aiWorkspace}>
            <div className={styles.liveAudioBadge}>
              <div className={styles.liveIndicatorDot} />
              <span className={styles.liveIndicatorText}>LIVE AUDIO FEED</span>
            </div>
            <div className={styles.aiAvatarCore}>
              <div className={styles.aiAvatarRing}>
                <div className={styles.aiAvatarInner}>
                  <svg width="22" height="22" viewBox="0 0 33 33" fill="none">
                    <path
                      d="M27 12L25.125 7.875L21 6L25.125 4.125L27 0L28.875 4.125L33 6L28.875 7.875L27 12ZM27 33L25.125 28.875L21 27L25.125 25.125L27 21L28.875 25.125L33 27L28.875 28.875L27 33ZM12 28.5L8.25 20.25L0 16.5L8.25 12.75L12 4.5L15.75 12.75L24 16.5L15.75 20.25L12 28.5Z"
                      fill="#002E6A"
                    />
                  </svg>
                </div>
              </div>
              <span className={styles.aiListeningText}>AI is listening...</span>
            </div>
          </div>

          {/* Question Card */}
          <div className={styles.questionCard}>
            <span className={styles.questionLabel}>CURRENT QUESTION</span>
            <h2 className={styles.questionText}>"{question.text}"</h2>
            <div className={styles.questionTags}>
              {questionTags.map((tag) => (
                <span key={tag} className={styles.questionTag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Answer Area */}
        <div className={styles.answerColumn}>
          <div className={styles.answerPanel}>
            {/* Header */}
            <div className={styles.answerHeader}>
              <h3 className={styles.answerTitle}>Your Answer</h3>
              <div className={styles.langToggleGroup}>
                <button
                  className={`${styles.langToggleBtn} ${lang === "EN" ? styles.langToggleBtnActive : ""}`}
                  onClick={() => setLang("EN")}
                >
                  EN
                </button>
                <button
                  className={`${styles.langToggleBtn} ${lang === "AR" ? styles.langToggleBtnActive : ""}`}
                  onClick={() => setLang("AR")}
                >
                  AR
                </button>
              </div>
            </div>

            {/* Textarea */}
            <div className={styles.answerBody}>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here or use the microphone to dictate..."
                className={styles.answerTextarea}
                dir={lang === "AR" ? "rtl" : "ltr"}
              />
            </div>

            {/* Mic Control */}
            <div className={styles.micSection}>
              <VoiceRecorder
                onTranscript={(text) => setAnswer((prev) => prev + " " + text)}
              />
            </div>

            {/* Submit */}
            <div className={styles.submitSection}>
              <button
                onClick={handleSubmit}
                disabled={loading || !answer.trim()}
                className={styles.submitAnswerBtn}
              >
                {loading ? "Evaluating..." : "Submit Answer"}
                {!loading && (
                  <svg width="19" height="16" viewBox="0 0 19 16" fill="none">
                    <path
                      d="M0 16V0L19 8L0 16ZM2 13L13.85 8L2 3V6.5L8 8L2 9.5V13ZM2 13V8V3V6.5V9.5V13Z"
                      fill="#002E6A"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* AI Evaluation Panel */}
      <aside className={`${styles.evalPanel} ${result ? styles.evalPanelOpen : ""}`}>
        <div className={styles.evalContainer}>
          <div className={styles.evalHeader}>
            <h2 className={styles.evalTitle}>AI Evaluation</h2>
            <button className={styles.evalCloseBtn} onClick={() => setResult(null)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M1.4 14L0 12.6L5.6 7L0 1.4L1.4 0L7 5.6L12.6 0L14 1.4L8.4 7L14 12.6L12.6 14L7 8.4L1.4 14Z"
                  fill="#C2C6D6"
                />
              </svg>
            </button>
          </div>

          <div className={styles.evalBody}>
            {/* Score Ring */}
            <div className={styles.scoreRingSection}>
              <div className={styles.scoreRingContainer}>
                <svg width="140" height="140" viewBox="0 0 192 192" fill="none">
                  <circle cx="96" cy="96" r="88" stroke="#2F3445" strokeWidth="12" fill="none" />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#4AE176"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    transform="rotate(-90 96 96)"
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                </svg>
                <div className={styles.scoreRingInner}>
                  <span className={styles.scoreValue}>{scorePercent}</span>
                  <span className={styles.scoreLabel}>COMPLETENESS</span>
                </div>
              </div>
            </div>

            {/* Feedback */}
            <div className={styles.evalFeedbackSection}>
              <h3 className={styles.evalFeedbackTitle}>Feedback</h3>
              <p className={styles.evalFeedbackText}>{result?.feedback}</p>
            </div>

            {/* Strengths & Improvements */}
            <div className={styles.evalTagsGrid}>
              <div className={styles.evalTagGroup}>
                <div className={styles.evalTagGroupHeader}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M5.73333 9.73333L10.4333 5.03333L9.5 4.1L5.73333 7.86667L3.83333 5.96667L2.9 6.9L5.73333 9.73333ZM6.66667 13.3333C5.74444 13.3333 4.87778 13.1583 4.06667 12.8083C3.25556 12.4583 2.55 11.9833 1.95 11.3833C1.35 10.7833 0.875 10.0778 0.525 9.26667C0.175 8.45555 0 7.58889 0 6.66667C0 5.74444 0.175 4.87778 0.525 4.06667C0.875 3.25556 1.35 2.55 1.95 1.95C2.55 1.35 3.25556 0.875 4.06667 0.525C4.87778 0.175 5.74444 0 6.66667 0C7.58889 0 8.45555 0.175 9.26667 0.525C10.0778 0.875 10.7833 1.35 11.3833 1.95C11.9833 2.55 12.4583 3.25556 12.8083 4.06667C13.1583 4.87778 13.3333 5.74444 13.3333 6.66667C13.3333 7.58889 13.1583 8.45555 12.8083 9.26667C12.4583 10.0778 11.9833 10.7833 11.3833 11.3833C10.7833 11.9833 10.0778 12.4583 9.26667 12.8083C8.45555 13.1583 7.58889 13.3333 6.66667 13.3333Z"
                      fill="#4AE176"
                    />
                  </svg>
                  <span className={styles.strengthsLabel}>STRENGTHS</span>
                </div>
                <div className={styles.evalTagList}>
                  {strengthsList.map((s, i) => (
                    <span key={i} className={styles.strengthTag}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.evalTagGroup}>
                <div className={styles.evalTagGroupHeader}>
                  <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                    <path
                      d="M0.933333 8L0 7.06667L4.93333 2.1L7.6 4.76667L11.0667 1.33333H9.33333V0H13.3333V4H12V2.26667L7.6 6.66667L4.93333 4L0.933333 8Z"
                      fill="#FFB4AB"
                    />
                  </svg>
                  <span className={styles.improvementLabel}>IMPROVEMENT</span>
                </div>
                <div className={styles.evalTagList}>
                  {improvementList.map((item, i) => (
                    <span key={i} className={styles.improvementTag}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <div className={styles.evalAction}>
              <button className={styles.continueBtn} onClick={handleNext}>
                {currentIndex + 1 < totalQuestions
                  ? "Continue to Next Question"
                  : "View Final Results"}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

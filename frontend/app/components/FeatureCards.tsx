"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../page.module.css";

const FEATURES = [
  {
    iconBg: "rgba(173, 198, 255, 0.10)",
    icon: (
      <svg width="26" height="27" viewBox="0 0 26 27" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 26.6667V20.9333C2.73333 19.7778 1.75 18.4278 1.05 16.8833C0.35 15.3389 0 13.7111 0 12C0 8.66667 1.16667 5.83333 3.5 3.5C5.83333 1.16667 8.66667 0 12 0C14.7778 0 17.2389 0.816667 19.3833 2.45C21.5278 4.08333 22.9222 6.21111 23.5667 8.83333L25.3 15.6667C25.4111 16.0889 25.3333 16.4722 25.0667 16.8167C24.8 17.1611 24.4444 17.3333 24 17.3333H21.3333V21.3333C21.3333 22.0667 21.0722 22.6944 20.55 23.2167C20.0278 23.7389 19.4 24 18.6667 24H16V26.6667H13.3333V21.3333H18.6667V14.6667H22.2667L21 9.5C20.4889 7.47778 19.4 5.83333 17.7333 4.56667C16.0667 3.3 14.1556 2.66667 12 2.66667C9.42222 2.66667 7.22222 3.56667 5.4 5.36667C3.57778 7.16667 2.66667 9.35556 2.66667 11.9333C2.66667 13.2667 2.93889 14.5333 3.48333 15.7333C4.02778 16.9333 4.8 18 5.8 18.9333L6.66667 19.7333V26.6667H4ZM10.6667 17.3333H13.3333L13.5333 15.6667C13.7111 15.6 13.8722 15.5222 14.0167 15.4333C14.1611 15.3444 14.2889 15.2444 14.4 15.1333L15.9333 15.8L17.2667 13.5333L15.9333 12.5333C15.9778 12.3556 16 12.1778 16 12C16 11.8222 15.9778 11.6444 15.9333 11.4667L17.2667 10.4667L15.9333 8.2L14.4 8.86667C14.2889 8.75556 14.1611 8.65556 14.0167 8.56667C13.8722 8.47778 13.7111 8.4 13.5333 8.33333L13.3333 6.66667H10.6667L10.4667 8.33333C10.2889 8.4 10.1278 8.47778 9.98333 8.56667C9.83889 8.65556 9.71111 8.75556 9.6 8.86667L8.06667 8.2L6.73333 10.4667L8.06667 11.4667C8.02222 11.6444 8 11.8222 8 12C8 12.1778 8.02222 12.3556 8.06667 12.5333L6.73333 13.5333L8.06667 15.8L9.6 15.1333C9.71111 15.2444 9.83889 15.3444 9.98333 15.4333C10.1278 15.5222 10.2889 15.6 10.4667 15.6667L10.6667 17.3333ZM12 14C11.4444 14 10.9722 13.8056 10.5833 13.4167C10.1944 13.0278 10 12.5556 10 12C10 11.4444 10.1944 10.9722 10.5833 10.5833C10.9722 10.1944 11.4444 10 12 10C12.5556 10 13.0278 10.1944 13.4167 10.5833C13.8056 10.9722 14 11.4444 14 12C14 12.5556 13.8056 13.0278 13.4167 13.4167C13.0278 13.8056 12.5556 14 12 14Z" fill="#ADC6FF" />
      </svg>
    ),
    title: "Adaptive AI Questions",
    desc: "Our AI adjusts difficulty in real-time based on your answers, mirroring the behavior of actual senior technical interviewers.",
    learnMoreClass: styles.learnMoreBlue,
  },
  {
    iconBg: "rgba(208, 188, 255, 0.10)",
    icon: (
      <svg width="19" height="26" viewBox="0 0 19 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.33333 16C8.22222 16 7.27778 15.6111 6.5 14.8333C5.72222 14.0556 5.33333 13.1111 5.33333 12V4C5.33333 2.88889 5.72222 1.94444 6.5 1.16667C7.27778 0.388889 8.22222 0 9.33333 0C10.4444 0 11.3889 0.388889 12.1667 1.16667C12.9444 1.94444 13.3333 2.88889 13.3333 4V12C13.3333 13.1111 12.9444 14.0556 12.1667 14.8333C11.3889 15.6111 10.4444 16 9.33333 16ZM8 25.3333V21.2333C5.68889 20.9222 3.77778 19.8889 2.26667 18.1333C0.755556 16.3778 0 14.3333 0 12H2.66667C2.66667 13.8444 3.31667 15.4167 4.61667 16.7167C5.91667 18.0167 7.48889 18.6667 9.33333 18.6667C11.1778 18.6667 12.75 18.0167 14.05 16.7167C15.35 15.4167 16 13.8444 16 12H18.6667C18.6667 14.3333 17.9111 16.3778 16.4 18.1333C14.8889 19.8889 12.9778 20.9222 10.6667 21.2333V25.3333H8ZM9.33333 13.3333C9.71111 13.3333 10.0278 13.2056 10.2833 12.95C10.5389 12.6944 10.6667 12.3778 10.6667 12V4C10.6667 3.62222 10.5389 3.30556 10.2833 3.05C10.0278 2.79444 9.71111 2.66667 9.33333 2.66667C8.95556 2.66667 8.63889 2.79444 8.38333 3.05C8.12778 3.30556 8 3.62222 8 4V12C8 12.3778 8.12778 12.6944 8.38333 12.95C8.63889 13.2056 8.95556 13.3333 9.33333 13.3333Z" fill="#D0BCFF" />
      </svg>
    ),
    title: "Pro Voice Input",
    desc: "Natural conversation analysis. Speak your answers naturally and let our AI evaluate your tone, pace, and technical vocabulary.",
    learnMoreClass: styles.learnMorePurple,
  },
  {
    iconBg: "rgba(74, 225, 118, 0.10)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.33333 18.6667H14.6667V16H5.33333V18.6667ZM5.33333 13.3333H18.6667V10.6667H5.33333V13.3333ZM5.33333 8H18.6667V5.33333H5.33333V8ZM2.66667 24C1.93333 24 1.30556 23.7389 0.783333 23.2167C0.261111 22.6944 0 22.0667 0 21.3333V2.66667C0 1.93333 0.261111 1.30556 0.783333 0.783333C1.30556 0.261111 1.93333 0 2.66667 0H21.3333C22.0667 0 22.6944 0.261111 23.2167 0.783333C23.7389 1.30556 24 1.93333 24 2.66667V21.3333C24 22.0667 23.7389 22.6944 23.2167 23.2167C22.6944 23.7389 22.0667 24 21.3333 24H2.66667ZM2.66667 21.3333H21.3333V2.66667H2.66667V21.3333Z" fill="#4AE176" />
      </svg>
    ),
    title: "Cinematic Reports",
    desc: "Receive a comprehensive PDF dossier detailing every strength and weakness discovered during your mock session.",
    learnMoreClass: styles.learnMoreGreen,
  },
];

export default function FeatureCards() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={styles.featureCards}
    >
      {FEATURES.map((feature, i) => (
        <div
          key={feature.title}
          className={`${styles.featureCard} ${visible ? styles.featureCardVisible : ""}`}
          style={{ animationDelay: `${i * 0.15}s` }}
        >
          <div className={styles.featureIconWrap} style={{ background: feature.iconBg }}>
            {feature.icon}
          </div>
          <div className={styles.featureTextBlock}>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDesc}>{feature.desc}</p>
          </div>
          <div className={styles.featureLearnMore}>
            <span className={feature.learnMoreClass}>LEARN MORE</span>
          </div>
        </div>
      ))}
    </div>
  );
}

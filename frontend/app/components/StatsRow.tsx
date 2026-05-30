"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../page.module.css";

interface Stat {
  target: number;
  suffix: string;
  label: string;
  valueClass: string;
}

const STATS: Stat[] = [
  { target: 10, suffix: "K+", label: "Interviews", valueClass: styles.statValue },
  { target: 95, suffix: "%", label: "Success Rate", valueClass: styles.statValueGreen },
  { target: 50, suffix: "+", label: "Job Roles", valueClass: styles.statValue },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let start: number | null = null;
    let raf: number;

    function step(timestamp: number) {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return count;
}

function StatItem({ stat, active }: { stat: Stat; active: boolean }) {
  const count = useCountUp(stat.target, 1800, active);
  return (
    <div className={styles.statItem}>
      <span className={stat.valueClass}>
        {count}{stat.suffix}
      </span>
      <span className={styles.statLabel}>{stat.label}</span>
    </div>
  );
}

export default function StatsRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.statsSection} ref={ref}>
      <div className={styles.statsDivider} />
      <div className={styles.statsRow}>
        {STATS.map((stat) => (
          <StatItem key={stat.label} stat={stat} active={active} />
        ))}
      </div>
    </div>
  );
}

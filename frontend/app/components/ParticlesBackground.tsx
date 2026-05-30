"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  radius: number;
  color: string;
  opacity: number;
  opacityDelta: number;
  speed: number;
  drift: number;
  driftOffset: number;
}

const COLORS = [
  "77, 142, 255",   // blue  #4D8EFF
  "87, 27, 193",    // purple #571BC1
  "139, 92, 246",   // violet #8B5CF6
  "59, 130, 246",   // sky    #3B82F6
];

function createParticle(canvasWidth: number, canvasHeight: number, randomY = false): Particle {
  return {
    x: Math.random() * canvasWidth,
    y: randomY ? Math.random() * canvasHeight : canvasHeight + Math.random() * 100,
    radius: 1.2 + Math.random() * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity: 0.08 + Math.random() * 0.28,
    opacityDelta: (Math.random() * 0.003 + 0.001) * (Math.random() < 0.5 ? 1 : -1),
    speed: 0.2 + Math.random() * 0.5,
    drift: 0.3 + Math.random() * 0.5,
    driftOffset: Math.random() * Math.PI * 2,
  };
}

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let tick = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COUNT = 55;
    const particles: Particle[] = Array.from({ length: COUNT }, () =>
      createParticle(canvas.width, canvas.height, true)
    );

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      tick++;

      for (const p of particles) {
        // Move upward
        p.y -= p.speed;
        // Gentle sine-wave horizontal drift
        p.x += Math.sin(tick * 0.008 + p.driftOffset) * p.drift * 0.3;

        // Pulse opacity
        p.opacity += p.opacityDelta;
        if (p.opacity >= 0.36 || p.opacity <= 0.06) p.opacityDelta *= -1;

        // Reset when off-screen top
        if (p.y < -p.radius * 2) {
          Object.assign(p, createParticle(canvas.width, canvas.height, false));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}

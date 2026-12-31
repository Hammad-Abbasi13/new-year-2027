
"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

function CelebrationFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      radius: number;
    };

    let particles: Particle[] = [];
    let animationId = 0;
    let lastBurst = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const burst = () => {
      const x = width * (0.12 + Math.random() * 0.76);
      const y = height * (0.08 + Math.random() * 0.45);
      const count = 65;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1 + Math.random() * 3.5;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 85,
          maxLife: 85,
          radius: 1 + Math.random() * 2,
        });
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (time - lastBurst > 1100) {
        burst();
        lastBurst = time;
      }

      particles = particles.filter((p) => p.life > 0);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.018;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 210, 135, ${p.life / p.maxLife})`;
        ctx.shadowBlur = 14;
        ctx.shadowColor = "#d8b66a";
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      animationId = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      particles = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="celebration-fireworks"
      aria-hidden="true"
    />
  );
}

function CelebrationContent() {
  const params = useSearchParams();

  const to = params.get("to") || "My Friend";
  const from = params.get("from") || "Hammad";
  const message =
    params.get("message") ||
    "May 2027 bring you happiness, success and countless blessings.";

  return (
    <main className="celebration-shell">
      <CelebrationFireworks />

      <div className="celebration-glow celebration-glow-one" />
      <div className="celebration-glow celebration-glow-two" />

      <section className="celebration-card">
        <p className="celebration-eyebrow">
          ✦ A NEW CHAPTER BEGINS ✦
        </p>

        <div className="celebration-ornament">✧</div>

        <h1>
          HAPPY NEW
          <br />
          <span>YEAR 2027</span>
        </h1>

        <div className="celebration-divider" />

        <p className="celebration-to">
          Dear <strong>{to}</strong>,
        </p>

        <div className="celebration-message">
          <p>
            May 2027 bring you new opportunities, beautiful memories,
            endless happiness and the courage to achieve everything
            your heart wishes for.
          </p>

          <p>
            May every new sunrise bring hope, every challenge make you
            stronger, and every moment give you a reason to smile.
          </p>

          <p>
            Wishing you a year filled with peace, success, love and
            countless blessings.
          </p>
          <p>
           {message}
          </p>
        </div>

        <div className="celebration-signature">
          <span>With warm wishes,</span>
          <strong>{from}</strong>
          <div>✦　✧　✦</div>
        </div>

        <p className="celebration-footer">
          MAY YOUR DREAMS FIND THEIR WAY TO YOU
        </p>
      </section>
    </main>
  );
}

export default function CelebrationPage() {
  return (
    <Suspense
      fallback={
        <main className="celebration-shell">
          <p className="celebration-eyebrow">Preparing your celebration…</p>
        </main>
      }
    >
      <CelebrationContent />
    </Suspense>
  );
}

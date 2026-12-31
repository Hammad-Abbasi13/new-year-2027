
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

function FireworksLayer() {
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
      const x = width * (0.15 + Math.random() * 0.7);
      const y = height * (0.12 + Math.random() * 0.42);
      const count = 55 + Math.floor(Math.random() * 35);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count;
        const speed = 1 + Math.random() * 3.2;

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 75,
          maxLife: 75,
          radius: 1 + Math.random() * 1.8,
        });
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (time - lastBurst > 1500) {
        burst();
        lastBurst = time;
      }

      particles = particles.filter((p) => p.life > 0);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.life--;

        const opacity = p.life / p.maxLife;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 210, 135, ${opacity})`;
        ctx.shadowBlur = 12;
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
      className="fireworks-canvas"
      aria-hidden="true"
    />
  );
}

function WishContent() {
  const params = useSearchParams();
  const router = useRouter();

  const to = params.get("to") || "My Friend";
  const from = params.get("from") || "Hammad";
  const message =
    params.get("message") ||
    "May this year bring you peaceful days, brave beginnings, genuine happiness, and countless reasons to smile.";

  const [musicOn, setMusicOn] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(3);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((current) => {
        if (current === null || current <= 1) {
          return null;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!musicOn) return;

    const AudioContextClass =
      window.AudioContext ||
      (window as Window & {
        webkitAudioContext?: typeof AudioContext;
      }).webkitAudioContext;

    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const master = ctx.createGain();

    master.gain.value = 0.025;
    master.connect(ctx.destination);

    const notes = [261.63, 329.63, 392, 523.25];

    const oscillators = notes.map((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.35 : 0.16;

      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();

      return oscillator;
    });

    return () => {
      oscillators.forEach((oscillator) => oscillator.stop());
      void ctx.close();
    };
  }, [musicOn]);

  return (
    <main className="wish-shell">
      <FireworksLayer />

      <div className="glow glow-one" />
      <div className="glow glow-two" />

      {countdown !== null && (
        <div className="countdown-screen">
          <p className="eyebrow">THE NIGHT IS YOURS</p>

          <div
            className="countdown-number"
            key={countdown}
            style={{ animation: "none" }}
          >
            {String(countdown).padStart(2, "0")}
          </div>

          <div className="gold-line" />

          <p className="countdown-caption">
            A NEW BEGINNING AWAITS
          </p>
        </div>
      )}

      {countdown === null && (
        <>
          <div className="wish-top">
            <span>✦ 2027</span>

            <button
              className="music-button"
              onClick={() => setMusicOn((value) => !value)}
            >
              {musicOn ? "♫ Sound off" : "♫ Play ambience"}
            </button>
          </div>

          <section className="wish-card grand-reveal">
            <p className="eyebrow">A LITTLE NOTE FOR YOU</p>

            <div className="ornament">✧</div>

            <h1>
              Happy New
              <br />
              <span>Year</span>
            </h1>

            <p className="year">
              TWO THOUSAND TWENTY-SEVEN
            </p>

            <div className="gold-line" />

            <p className="to-line">
              Dear <strong>{to}</strong>,
            </p>

            <p className="wish-message">
              May this year bring you peaceful days, brave beginnings,
              genuine happiness, and countless reasons to smile.
            </p>

            <button
              className="gold-button"
              onClick={() => {
                const query = new URLSearchParams({
                  to,
                  from,
                  message,
                });

                router.push(`/celebration?${query.toString()}`);
              }}
            >
              Reveal your special wish
            </button>

            <p className="footer-note">
              MAY YOUR YEAR SHINE BRIGHT
            </p>
          </section>

          <p className="bottom-note">
            A new year. A fresh page. Beautiful possibilities.
          </p>
        </>
      )}
    </main>
  );
}

export default function WishPage() {
  return (
    <Suspense
      fallback={
        <main className="loading">
          Preparing your greeting…
        </main>
      }
    >
      <WishContent />
    </Suspense>
  );
}

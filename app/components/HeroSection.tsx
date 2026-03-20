"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "100%", label: "IP Retained" },
  { value: "3-Layer", label: "Contract System" },
  { value: "Gov-Grade", label: "Security" },
  { value: "∞", label: "Scalability" },
];

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["rgba(196,30,58,", "rgba(0,229,160,", "rgba(255,255,255,"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255,255,255,${0.03 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* Canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Grid overlay */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />

      {/* Danger accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--danger), transparent)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20 pb-32">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 text-xs tracking-widest uppercase"
          style={{
            border: "1px solid var(--border)",
            background: "rgba(196,30,58,0.08)",
            color: "var(--muted)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--danger)", animation: "danger-pulse 2s infinite" }}
          />
          <span style={{ color: "var(--danger)" }}>LIVE</span>
          &nbsp;·&nbsp; BrainBox Studios · From Idea to Unstoppable
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight mb-6"
          style={{ color: "var(--foreground)" }}
        >
          We don&apos;t just
          <br />
          <span
            className="glitch-text"
            data-text="build technology."
            style={{ color: "var(--danger)" }}
          >
            build technology.
          </span>
          <br />
          <span style={{ color: "var(--foreground)", opacity: 0.9 }}>
            We architect
          </span>
          <br />
          <span
            className="inline-block"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--danger))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            inevitability.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl mb-10"
          style={{ color: "var(--muted)" }}
        >
          Whether you&apos;re launching a startup from a napkin sketch or deploying systems for a nation —{" "}
          <span style={{ color: "var(--foreground)" }}>we build what you actually need.</span>{" "}
          Grounded. Precise. Unstoppable.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#offers"
            className="px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-200 hover:scale-105"
            style={{
              background: "var(--danger)",
              color: "#fff",
              clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
            }}
          >
            See What We Build
          </a>
          <a
            href="#philosophy"
            className="px-8 py-4 text-sm tracking-widest uppercase transition-all duration-200 hover:opacity-80"
            style={{
              border: "1px solid var(--border)",
              color: "var(--muted)",
            }}
          >
            Our Philosophy →
          </a>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-0 left-0 right-0"
        style={{ borderTop: "1px solid var(--border)", background: "rgba(5,5,5,0.8)", backdropFilter: "blur(8px)" }}
      >
        <div className="max-w-5xl mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.value} className="text-center">
              <div className="text-xl font-black" style={{ color: "var(--danger)" }}>
                {s.value}
              </div>
              <div className="text-xs tracking-widest uppercase mt-1" style={{ color: "var(--muted)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-24 right-8 hidden md:flex flex-col items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <span className="text-xs tracking-widest uppercase" style={{ writingMode: "vertical-lr" }}>Scroll</span>
        <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, var(--muted), transparent)" }} />
      </motion.div>
    </section>
  );
}

"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pillars = [
  {
    code: "01",
    title: "Cash Before Spend",
    body: "Every system we build is designed to generate before it consumes. Revenue architecture first.",
  },
  {
    code: "02",
    title: "Elite & Precise",
    body: "We don't scale through volume. We scale through precision. Small, highly capable teams.",
  },
  {
    code: "03",
    title: "Systemize Everything",
    body: "If a process depends on a person, it will break. We turn people-dependent operations into systems.",
  },
  {
    code: "04",
    title: "Automate Excellence",
    body: "Automation isn't cost-cutting. It's force multiplication. We embed your best decisions into machines.",
  },
  {
    code: "05",
    title: "Brand as Asset",
    body: "Your technology, your identity. We build in a way that compounds your equity — not ours.",
  },
];

export default function PhilosophySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="philosophy"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 02 — Philosophy
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — main copy */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl font-black leading-tight mb-6"
              style={{ color: "var(--foreground)" }}
            >
              The silent architects
              <br />
              <span style={{ color: "var(--danger)" }}>behind unstoppable</span>
              <br />
              systems.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--muted)" }}
            >
              BrainBox Studios isn&apos;t a software company. We&apos;re an execution engine. We combine AI, robotics,
              leadership systems, and automation into a single force — then hand you the keys. Every
              engagement is designed to create compounding advantage that outlasts the contract.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base leading-relaxed mb-10"
              style={{ color: "var(--muted)" }}
            >
              We work with startups who have nothing but an idea, and governments who need something
              that cannot fail. The approach is the same: understand the mission, design the system,
              automate the execution.
            </motion.p>

            {/* Quote */}
            <motion.blockquote
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="relative pl-5 py-2"
              style={{ borderLeft: "2px solid var(--danger)" }}
            >
              <p className="text-lg font-medium italic mb-2" style={{ color: "var(--foreground)" }}>
                &ldquo;Big things and small things take the same effort. Build big.&rdquo;
              </p>
              <cite className="text-xs tracking-widest not-italic uppercase" style={{ color: "var(--muted)" }}>
                — Larry Fink, BlackRock
              </cite>
            </motion.blockquote>
          </div>

          {/* Right — pillars */}
          <div className="space-y-1">
            {pillars.map((p, i) => (
              <motion.div
                key={p.code}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="group flex gap-4 p-5 cursor-default transition-colors duration-200"
                style={{ borderBottom: "1px solid var(--border)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--surface)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                <span
                  className="text-xs font-mono mt-1 shrink-0"
                  style={{ color: "var(--danger)" }}
                >
                  {p.code}
                </span>
                <div>
                  <div
                    className="text-sm font-semibold mb-1 tracking-wide"
                    style={{ color: "var(--foreground)" }}
                  >
                    {p.title}
                  </div>
                  <div className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {p.body}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const pieces = [
  {
    num: "I",
    title: "Playbook License",
    sub: "Recurring Revenue · IP Ownership · National Rollout",
    description:
      "We don't sell you software and walk away. We license you a playbook — a complete execution system documented down to the decision tree. You pay to use it. We retain it. It evolves. You benefit.",
    detail:
      "Includes: system documentation, operational runbooks, AI models, automation scripts, and all future iterations. Renewal ensures you always run on the latest version.",
    color: "var(--danger)",
  },
  {
    num: "II",
    title: "R&D + Maintenance Roadmap",
    sub: "Future-Proof Guarantee · Quarterly Reports · Continuous Evolution",
    description:
      "Technology that doesn't evolve dies. Every contract includes a dedicated R&D lane — your system is on a roadmap, not a shelf. Quarterly reports keep you informed without overwhelming you.",
    detail:
      "Includes: quarterly system audits, performance benchmarks, feature roadmap, security patches, and technology upgrades. You never fall behind.",
    color: "var(--accent)",
  },
  {
    num: "III",
    title: "IP Ownership & Licensing Rights",
    sub: "We Retain 100% IP · Perpetual Usage License · No Vendor Lock-In",
    description:
      "We retain full intellectual property of the systems we build. You receive a perpetual, irrevocable usage license. This is not vendor lock-in — it's the opposite. You can operate independently forever.",
    detail:
      "Includes: perpetual operational license, source code access (with usage restrictions), white-label rights for your organization, and full documentation ownership transfer.",
    color: "var(--foreground)",
  },
];

export default function BusinessModelSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section
      id="model"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: "var(--surface)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 05 — Business Model
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              The Three-Piece
              <br />
              <span style={{ color: "var(--danger)" }}>Contract System.</span>
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--muted)" }}>
              Most tech engagements end when the contract ends. Ours don&apos;t. We designed a model
              that creates compounding value — for you and for us. Everyone wins when the system
              keeps improving.
            </p>

            {/* Flow diagram */}
            <div className="space-y-0">
              {pieces.map((p, i) => (
                <motion.button
                  key={p.num}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  onClick={() => setActive(i)}
                  className="w-full text-left flex items-start gap-5 p-5 transition-all duration-200"
                  style={{
                    background: active === i ? "var(--surface-2)" : "transparent",
                    borderLeft: active === i ? `3px solid ${p.color}` : "3px solid var(--border)",
                  }}
                >
                  <span
                    className="text-xl font-black mt-0.5 shrink-0 w-7"
                    style={{ color: p.color, fontFamily: "var(--font-geist-mono)" }}
                  >
                    {p.num}
                  </span>
                  <div>
                    <div className="font-bold text-base mb-1" style={{ color: "var(--foreground)" }}>
                      {p.title}
                    </div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>
                      {p.sub}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Recurring revenue note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-8 px-5 py-4"
              style={{
                background: "rgba(196,30,58,0.06)",
                border: "1px solid rgba(196,30,58,0.2)",
              }}
            >
              <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: "var(--danger)" }}>
                Why this works
              </div>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                IP-retention + licensing = recurring revenue that compounds as we add more clients.
                Your fee funds better technology for the next client — and the one after.
              </p>
            </motion.div>
          </motion.div>

          {/* Active detail card */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="sticky top-24 p-8"
            style={{
              background: "var(--background)",
              border: `1px solid ${pieces[active].color}`,
            }}
          >
            <div
              className="text-5xl font-black mb-4 font-mono"
              style={{ color: pieces[active].color, opacity: 0.3 }}
            >
              {pieces[active].num}
            </div>
            <h3 className="text-2xl font-black mb-3" style={{ color: "var(--foreground)" }}>
              {pieces[active].title}
            </h3>
            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              {pieces[active].description}
            </p>
            <div
              className="p-4 text-sm leading-relaxed"
              style={{
                background: "var(--surface)",
                borderLeft: `2px solid ${pieces[active].color}`,
                color: "var(--muted)",
              }}
            >
              <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                What&apos;s included:{" "}
              </span>
              {pieces[active].detail}
            </div>

            <a
              href="#contact"
              className="mt-6 block text-center text-xs tracking-widest uppercase py-3 transition-all duration-200"
              style={{
                background: pieces[active].color === "var(--danger)" ? "var(--danger)" : "transparent",
                color: pieces[active].color === "var(--danger)" ? "#fff" : "var(--foreground)",
                border: pieces[active].color === "var(--danger)" ? "none" : "1px solid var(--border)",
              }}
            >
              Discuss This Model →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

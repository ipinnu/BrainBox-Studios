"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const metrics = [
  { value: "10,000+", label: "Users Onboarded" },
  { value: "3", label: "Integrated Systems" },
  { value: "99.8%", label: "Uptime SLA" },
  { value: "< 4wks", label: "Deployment Window" },
];

const modules = [
  { icon: "◈", title: "Mobile App", sub: "iOS & Android deployment" },
  { icon: "◉", title: "Admin Dashboard", sub: "Real-time analytics & control" },
  { icon: "◆", title: "Training Module", sub: "Digital onboarding system" },
  { icon: "◼", title: "Automation Layer", sub: "Background process engine" },
];

export default function ShowcaseSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="work"
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* Background accent */}
      <div
        className="absolute -right-64 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(196,30,58,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 06 — Case Study
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* Client badge */}
            <div
              className="inline-flex items-center gap-2 mb-6 text-xs font-mono tracking-widest uppercase px-4 py-2"
              style={{
                border: "1px solid var(--border)",
                color: "var(--muted)",
                background: "var(--surface)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
              Active Deployment · Government Sector
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              NYSC / SAED
              <br />
              <span style={{ color: "var(--danger)" }}>National System</span>
              <br />
              Deployment
            </h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: "var(--muted)" }}>
              Built for the National Youth Service Corps — Skills Acquisition and Entrepreneurship
              Development programme. A full-stack digital ecosystem for training, tracking, and
              deploying tens of thousands of youth participants at national scale.
            </p>

            <blockquote
              className="pl-5 py-2 mb-8 italic"
              style={{ borderLeft: "2px solid var(--danger)", color: "var(--muted)" }}
            >
              &ldquo;We do not sell software. We license a system that evolves with your mission.&rdquo;
            </blockquote>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="p-4"
                  style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                >
                  <div className="text-2xl font-black mb-1" style={{ color: "var(--danger)" }}>
                    {m.value}
                  </div>
                  <div className="text-xs tracking-wide" style={{ color: "var(--muted)" }}>
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Mock UI */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* System architecture visual */}
            <div
              className="p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="flex items-center justify-between mb-6 pb-4"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div>
                  <div className="text-xs font-mono tracking-widest uppercase" style={{ color: "var(--danger)" }}>
                    System Overview
                  </div>
                  <div className="text-sm font-bold mt-1" style={{ color: "var(--foreground)" }}>
                    NYSC–SAED Platform v2.4
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 text-xs px-3 py-1 font-mono"
                  style={{ background: "rgba(0,229,160,0.1)", color: "var(--accent)", border: "1px solid rgba(0,229,160,0.2)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent)" }} />
                  Online
                </div>
              </div>

              {/* Mock bar chart */}
              <div className="mb-6">
                <div className="text-xs mb-3" style={{ color: "var(--muted)" }}>
                  Participant Onboarding — Last 6 Months
                </div>
                <div className="flex items-end gap-2 h-20">
                  {[40, 65, 55, 80, 90, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={inView ? { height: `${h}%` } : {}}
                      transition={{ duration: 0.6, delay: 0.4 + i * 0.08 }}
                      className="flex-1 rounded-sm"
                      style={{
                        background: i === 5 ? "var(--danger)" : "var(--surface-2)",
                        border: "1px solid var(--border)",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Module list */}
              <div className="space-y-3">
                {modules.map((m, i) => (
                  <motion.div
                    key={m.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                    className="flex items-center gap-4 p-3"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span style={{ color: "var(--danger)" }}>{m.icon}</span>
                    <div className="flex-1">
                      <div className="text-xs font-semibold" style={{ color: "var(--foreground)" }}>
                        {m.title}
                      </div>
                      <div className="text-xs" style={{ color: "var(--muted)" }}>
                        {m.sub}
                      </div>
                    </div>
                    <div
                      className="text-xs font-mono px-2 py-0.5"
                      style={{
                        background: "rgba(0,229,160,0.08)",
                        color: "var(--accent)",
                        border: "1px solid rgba(0,229,160,0.15)",
                      }}
                    >
                      LIVE
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-xs text-center" style={{ color: "var(--muted)" }}>
              * System overview — client-specific data redacted
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

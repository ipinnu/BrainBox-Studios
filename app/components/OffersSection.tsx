"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const offers = [
  {
    tier: "Starter",
    icon: "◈",
    title: "Build Your MVP",
    tagline: "You have an idea. We make it real.",
    description:
      "From napkin sketch to working product. We design, build, and launch your Minimum Viable Product — fast, clean, and owned entirely by you.",
    bullets: [
      "Full-stack web or mobile app",
      "UI/UX design included",
      "Shipped in weeks, not months",
      "You own 100% of the code",
    ],
    cta: "Start Building",
    accent: "var(--accent)",
    badge: "For Founders",
  },
  {
    tier: "Core",
    icon: "◉",
    title: "Startup Strategy Session",
    tagline: "We think through the hard parts with you.",
    description:
      "Got an idea but not sure where to start? We sit down with you — no jargon, no sales pitch — and map out your tech roadmap, business model, and execution plan.",
    bullets: [
      "1-on-1 strategic consultation",
      "Tech stack recommendation",
      "Business model clarity",
      "Actionable 90-day roadmap",
    ],
    cta: "Book a Session",
    accent: "var(--foreground)",
    badge: "For Anyone",
  },
  {
    tier: "Growth",
    icon: "◆",
    title: "Automation & AI Integration",
    tagline: "Turn your best decisions into machines.",
    description:
      "We analyze your existing workflows and build intelligent automation that eliminates bottlenecks, reduces cost, and compounds over time.",
    bullets: [
      "Process audit & mapping",
      "Custom AI/ML pipelines",
      "Workflow automation",
      "Ongoing optimization",
    ],
    cta: "Automate Now",
    accent: "var(--danger)",
    badge: "For Businesses",
    featured: true,
  },
  {
    tier: "Enterprise",
    icon: "◼",
    title: "System Architecture",
    tagline: "Infrastructure that cannot fail.",
    description:
      "For organizations that need more than software — they need a system. We architect end-to-end solutions for enterprises and institutions at national scale.",
    bullets: [
      "Full system design & deployment",
      "Robotics & physical tech integration",
      "Security-grade infrastructure",
      "Playbook licensing model",
    ],
    cta: "Engage Us",
    accent: "var(--danger)",
    badge: "For Enterprises",
  },
  {
    tier: "Government",
    icon: "⬡",
    title: "Institutional Deployment",
    tagline: "Deployments that shape nations.",
    description:
      "Purpose-built for government agencies, national programs, and large institutions. We've done it before. We retain the IP, you get a system that evolves with your mission.",
    bullets: [
      "National-scale deployments",
      "Compliance & security",
      "Training & onboarding systems",
      "Perpetual usage license",
    ],
    cta: "Partner With Us",
    accent: "var(--danger)",
    badge: "Gov & Institutional",
  },
];

export default function OffersSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="offers"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: "var(--surface)" }}
    >
      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--danger), transparent)" }}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 03 — What We Build
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ color: "var(--foreground)" }}
          >
            Whether you&apos;re starting from zero
            <br />
            <span style={{ color: "var(--danger)" }}>or scaling a nation</span> — we&apos;re with you.
          </h2>
          <p className="text-base max-w-2xl" style={{ color: "var(--muted)" }}>
            No gatekeeping. No minimum budget to get started. Every client gets the same precision and
            commitment — the scope just changes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {offers.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="relative flex flex-col p-7 transition-all duration-300 group cursor-default"
              style={{
                background: o.featured ? "var(--surface-2)" : "var(--background)",
                border: o.featured ? `1px solid var(--danger)` : "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                if (!o.featured) {
                  el.style.borderColor = "rgba(255,255,255,0.15)";
                  el.style.background = "var(--surface-2)";
                }
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                if (!o.featured) {
                  el.style.borderColor = "var(--border)";
                  el.style.background = "var(--background)";
                }
              }}
            >
              {o.featured && (
                <div
                  className="absolute -top-3 left-6 text-xs px-3 py-1 font-mono tracking-widest uppercase"
                  style={{ background: "var(--danger)", color: "#fff" }}
                >
                  Most Popular
                </div>
              )}

              <div className="flex items-start justify-between mb-5">
                <span className="text-2xl" style={{ color: o.accent }}>
                  {o.icon}
                </span>
                <span
                  className="text-xs font-mono tracking-widest uppercase px-2 py-1"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--muted)",
                  }}
                >
                  {o.badge}
                </span>
              </div>

              <h3
                className="text-lg font-bold mb-1 tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                {o.title}
              </h3>
              <p className="text-sm font-medium mb-3" style={{ color: o.accent }}>
                {o.tagline}
              </p>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
                {o.description}
              </p>

              <ul className="space-y-2 mb-8 flex-1">
                {o.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "var(--muted)" }}>
                    <span style={{ color: o.accent, marginTop: "2px" }}>→</span>
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="text-xs tracking-widest uppercase py-3 text-center block transition-all duration-200"
                style={{
                  background: o.featured ? "var(--danger)" : "transparent",
                  color: o.featured ? "#fff" : "var(--foreground)",
                  border: o.featured ? "none" : "1px solid var(--border)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  if (!o.featured) {
                    el.style.background = "var(--danger)";
                    el.style.color = "#fff";
                    el.style.borderColor = "var(--danger)";
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  if (!o.featured) {
                    el.style.background = "transparent";
                    el.style.color = "var(--foreground)";
                    el.style.borderColor = "var(--border)";
                  }
                }}
              >
                {o.cta} →
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
          style={{ color: "var(--muted)" }}
        >
          <p className="text-sm">
            Not sure which one fits?{" "}
            <a
              href="#contact"
              className="underline transition-colors"
              style={{ color: "var(--foreground)" }}
            >
              Just talk to us.
            </a>{" "}
            No pitch. No pressure.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

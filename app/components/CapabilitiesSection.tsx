"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const physical = [
  { label: "AI & Machine Learning", sub: "Custom models, not off-the-shelf wrappers" },
  { label: "Robotics & Automation", sub: "Physical systems that operate with zero error" },
  { label: "IoT & Embedded Systems", sub: "Machines that talk, sense, and act" },
  { label: "Computer Vision", sub: "Eyes that see what humans miss" },
  { label: "Edge Computing", sub: "Intelligence deployed at the source" },
];

const mental = [
  { label: "Leadership Systems", sub: "Decision frameworks that scale beyond the founder" },
  { label: "Operational Architecture", sub: "Organizations designed like machines" },
  { label: "Funding Logic", sub: "Capital strategy aligned with execution reality" },
  { label: "IP Strategy", sub: "Building assets, not just products" },
  { label: "Execution Playbooks", sub: "Documented, licensable, repeatable systems" },
];

function CapColumn({
  title,
  color,
  badge,
  items,
  icon,
  delay = 0,
  inView,
}: {
  title: string;
  color: string;
  badge: string;
  items: { label: string; sub: string }[];
  icon: string;
  delay?: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay }}
      className="flex-1 p-8"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
      }}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">{icon}</span>
        <span
          className="text-xs font-mono tracking-widest uppercase px-2 py-1"
          style={{ background: "rgba(255,255,255,0.04)", color: "var(--muted)" }}
        >
          {badge}
        </span>
      </div>
      <h3 className="text-2xl font-black mb-2" style={{ color }}>
        {title}
      </h3>
      <div className="h-px mb-6" style={{ background: color, opacity: 0.3 }} />
      <ul className="space-y-4">
        {items.map((item, i) => (
          <motion.li
            key={item.label}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: delay + 0.2 + i * 0.07 }}
            className="flex items-start gap-3"
          >
            <span className="text-xs mt-1 shrink-0" style={{ color }}>■</span>
            <div>
              <div className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                {item.label}
              </div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                {item.sub}
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function CapabilitiesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="capabilities"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 04 — Two Frontiers
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: "var(--foreground)" }}>
            The visible machinery.
            <br />
            <span style={{ color: "var(--danger)" }}>The invisible machinery.</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: "var(--muted)" }}>
            Most companies build one or the other. We build both — and wire them together into a
            system that builds itself.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6">
          <CapColumn
            title="Physical Tech"
            badge="Hard Tech"
            color="var(--danger)"
            icon="⬡"
            items={physical}
            delay={0.1}
            inView={inView}
          />

          {/* Center divider */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden md:flex flex-col items-center justify-center gap-4 px-4"
          >
            <div className="flex-1 w-px" style={{ background: "linear-gradient(to bottom, transparent, var(--border), transparent)" }} />
            <div
              className="w-10 h-10 flex items-center justify-center text-xs font-black rounded-full"
              style={{ background: "var(--danger)", color: "#fff" }}
            >
              +
            </div>
            <div className="flex-1 w-px" style={{ background: "linear-gradient(to bottom, transparent, var(--border), transparent)" }} />
          </motion.div>

          <CapColumn
            title="Mental Tech"
            badge="Strategy"
            color="var(--accent)"
            icon="◈"
            items={mental}
            delay={0.2}
            inView={inView}
          />
        </div>

        {/* Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12 text-center py-8 px-6"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderTop: "2px solid var(--danger)",
          }}
        >
          <p className="text-xl md:text-2xl font-black" style={{ color: "var(--foreground)" }}>
            Together, they form a system that{" "}
            <span style={{ color: "var(--danger)" }}>builds itself.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    category: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Future: connect to backend / email service
    setSent(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-6"
      style={{ background: "var(--surface)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--danger), transparent)" }}
      />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-px flex-1" style={{ background: "var(--border)" }} />
          <span className="text-xs tracking-widest uppercase font-mono" style={{ color: "var(--danger)" }}>
            § 07 — Get In Touch
          </span>
          <div className="h-px w-8" style={{ background: "var(--danger)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl font-black mb-4 leading-tight" style={{ color: "var(--foreground)" }}>
              Start a
              <br />
              <span style={{ color: "var(--danger)" }}>conversation.</span>
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--muted)" }}>
              No spam. No aggressive follow-ups. Tell us about your situation and we&apos;ll be
              straight with you about whether and how we can help.
            </p>

            <div className="space-y-5">
              <div>
                <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: "var(--muted)" }}>
                  Email
                </div>
                <a
                  href="mailto:contact@brainboxstudios.com.ng"
                  className="text-sm transition-colors hover:underline"
                  style={{ color: "var(--foreground)" }}
                >
                  contact@brainboxstudios.com.ng
                </a>
              </div>

              <div>
                <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: "var(--muted)" }}>
                  Response Time
                </div>
                <p className="text-sm" style={{ color: "var(--foreground)" }}>
                  Within 24–48 hours. No automated replies.
                </p>
              </div>

              <div>
                <div className="text-xs font-mono tracking-widest uppercase mb-1" style={{ color: "var(--muted)" }}>
                  Who We Work With
                </div>
                <ul className="space-y-1">
                  {[
                    "Founders with an idea",
                    "Startups ready to scale",
                    "Enterprises needing automation",
                    "Government & institutions",
                    "Anyone who wants it done right",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
                      <span style={{ color: "var(--danger)" }}>→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {sent ? (
              <div
                className="p-8 text-center"
                style={{ border: "1px solid var(--accent)", background: "rgba(0,229,160,0.05)" }}
              >
                <div className="text-3xl mb-4" style={{ color: "var(--accent)" }}>◉</div>
                <h3 className="text-xl font-black mb-2" style={{ color: "var(--foreground)" }}>
                  Transmission received.
                </h3>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  We&apos;ll review your message and get back to you within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name", label: "Full Name", type: "text", required: true },
                  { name: "email", label: "Email Address", type: "email", required: true },
                  { name: "org", label: "Company / Organization (optional)", type: "text", required: false },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      htmlFor={field.name}
                      className="block text-xs font-mono tracking-widest uppercase mb-2"
                      style={{ color: "var(--muted)" }}
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      type={field.type}
                      required={field.required}
                      value={form[field.name as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      className="w-full px-4 py-3 text-sm outline-none transition-colors"
                      style={{
                        background: "var(--background)",
                        border: "1px solid var(--border)",
                        color: "var(--foreground)",
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "var(--danger)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="category"
                    className="block text-xs font-mono tracking-widest uppercase mb-2"
                    style={{ color: "var(--muted)" }}
                  >
                    I&apos;m interested in
                  </label>
                  <select
                    id="category"
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 text-sm outline-none appearance-none transition-colors"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      color: form.category ? "var(--foreground)" : "var(--muted)",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--danger)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  >
                    <option value="" disabled>Select an option</option>
                    <option value="mvp">Building an MVP</option>
                    <option value="consult">Startup Strategy Consultation</option>
                    <option value="automation">Automation & AI Integration</option>
                    <option value="enterprise">Enterprise System Architecture</option>
                    <option value="government">Institutional / Government Deployment</option>
                    <option value="other">Something else</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono tracking-widest uppercase mb-2"
                    style={{ color: "var(--muted)" }}
                  >
                    Tell us about your situation
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What are you building? What's the challenge? What does success look like?"
                    className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors"
                    style={{
                      background: "var(--background)",
                      border: "1px solid var(--border)",
                      color: "var(--foreground)",
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--danger)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-200 hover:opacity-90 active:scale-[0.99]"
                  style={{
                    background: "var(--danger)",
                    color: "#fff",
                    clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
                  }}
                >
                  Send Transmission →
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

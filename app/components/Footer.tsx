"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6"
      style={{
        background: "var(--background)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <a href="#">
          <Image
            src="/logo.svg"
            alt="BrainBox Studios"
            width={150}
            height={26}
            className="logo-img"
            style={{ height: "26px", width: "auto", opacity: 0.7 }}
          />
        </a>

        <div className="flex flex-wrap justify-center gap-6">
          {["#philosophy", "#offers", "#capabilities", "#model", "#work", "#contact"].map((href) => (
            <a
              key={href}
              href={href}
              className="text-xs tracking-widest uppercase transition-colors"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {href.slice(1)}
            </a>
          ))}
        </div>

        <div className="text-xs font-mono" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} BrainBox Studios. All rights reserved.
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 text-center" style={{ borderTop: "1px solid var(--border)" }}>
        <p
          className="text-xs font-mono tracking-widest italic"
          style={{ color: "var(--muted)", opacity: 0.5 }}
        >
          &ldquo;We don&apos;t just build technology. We architect inevitability.&rdquo;
        </p>
      </div>
    </footer>
  );
}

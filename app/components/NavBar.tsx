"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Offers", href: "#offers" },
  { label: "Model", href: "#model" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(5,5,5,0.95)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <Image
            src="/logo.svg"
            alt="BrainBox Studios"
            width={180}
            height={31}
            priority
            className="logo-img"
            style={{ height: "31px", width: "auto" }}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--foreground)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden md:block text-xs tracking-widest uppercase px-4 py-2 transition-all duration-200"
            style={{
              background: "var(--danger)",
              color: "#fff",
              clipPath: "polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)",
            }}
          >
            Engage
          </a>
          {/* Mobile menu toggle */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className="block w-5 h-px transition-all" style={{ background: "var(--foreground)", transform: open ? "rotate(45deg) translateY(3px)" : "" }} />
            <span className="block h-px transition-all" style={{ background: "var(--foreground)", width: open ? "20px" : "14px", opacity: open ? 0 : 1 }} />
            <span className="block w-5 h-px transition-all" style={{ background: "var(--foreground)", transform: open ? "rotate(-45deg) translateY(-3px)" : "" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(5,5,5,0.98)", borderColor: "var(--border)" }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-sm tracking-widest uppercase"
              style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}
            >
              {l.label}
            </a>
          ))}
          <div className="px-6 py-4">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block text-center text-xs tracking-widest uppercase py-3"
              style={{ background: "var(--danger)", color: "#fff" }}
            >
              Engage Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

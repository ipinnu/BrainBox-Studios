"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="w-9 h-9 flex items-center justify-center rounded border text-xs font-mono tracking-widest transition-colors"
      style={{
        borderColor: "var(--border)",
        color: "var(--muted)",
        background: "transparent",
      }}
      aria-label="Toggle theme"
    >
      {dark ? "◐" : "●"}
    </button>
  );
}

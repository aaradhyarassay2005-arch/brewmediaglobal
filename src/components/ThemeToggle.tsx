"use client";

import { useEffect, useState } from "react";

type Theme = "mocha" | "midnight";

const THEMES: { id: Theme; label: string; swatch: string }[] = [
  { id: "mocha", label: "Mocha (dark)", swatch: "#17110D" },
  { id: "midnight", label: "Midnight blue", swatch: "#3E6EE6" },
];

/**
 * Two-swatch theme switcher. Sets [data-theme] on <html>, which flips the
 * CSS variables that drive every semantic color token, and persists the
 * choice to localStorage.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("mocha");

  useEffect(() => {
    const raw = localStorage.getItem("brew-theme");
    const stored: Theme = raw === "midnight" ? "midnight" : "mocha";
    setTheme(stored);
    document.documentElement.setAttribute("data-theme", stored);
  }, []);

  const apply = (t: Theme) => {
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    try {
      localStorage.setItem("brew-theme", t);
    } catch {}
  };

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="flex items-center gap-1 rounded-full border border-line-strong p-1"
    >
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => apply(t.id)}
          aria-pressed={theme === t.id}
          aria-label={t.label}
          title={t.label}
          className={`h-6 w-6 rounded-full border border-line transition-all duration-300 ${
            theme === t.id
              ? "ring-2 ring-highlight ring-offset-2 ring-offset-bg"
              : "opacity-60 hover:opacity-100"
          }`}
          style={{ background: t.swatch }}
        >
          <span className="sr-only">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

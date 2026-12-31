"use client";

import { Moon, Sun } from "lucide-react";

/** Toggles data-theme on <html>. Icon visibility is driven by CSS, so no state or hydration mismatch. */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-fg-soft transition-colors hover:border-fg hover:text-fg"
    >
      <Sun className="icon-sun size-[17px]" aria-hidden />
      <Moon className="icon-moon size-[17px]" aria-hidden />
    </button>
  );
}

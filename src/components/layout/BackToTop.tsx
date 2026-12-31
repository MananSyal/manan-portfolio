"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[0.9375rem] text-fg-soft transition-colors hover:border-fg hover:text-fg"
    >
      Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" aria-hidden />
    </button>
  );
}

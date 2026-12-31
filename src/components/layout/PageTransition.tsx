"use client";

import { motion } from "motion/react";

/**
 * Mounted via app/template.tsx, so it re-mounts on every navigation and plays a
 * short fade-in. Enter-only: it never delays navigation or blocks content, and
 * it is skipped when the user prefers reduced motion (MotionConfig in layout).
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

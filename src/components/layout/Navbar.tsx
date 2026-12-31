"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { routes, site } from "@/data/portfolio";
import { cn, pad } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/Button";
import { ThemeToggle } from "./ThemeToggle";

const primary = routes.filter((r) => r.primary && r.href !== "/contact");

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu is "open" only for the path it was opened on, so any navigation (links, back/forward) closes it.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuPath(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-line bg-bg/85 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-[0.875rem] font-semibold tracking-[0.22em] sm:text-[0.9375rem]" aria-label={`${site.name} — home`}>
          MANAN SYAL<span className="text-accent"></span>
        </Link>


        <div className="flex items-center gap-2.5">
        <ul className="mr-5 hidden items-center gap-7 lg:flex xl:mr-10 xl:gap-10">
          {primary.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("relative block py-2 text-base font-medium transition-colors xl:text-[1.0625rem]", active ? "text-fg" : "text-muted hover:text-fg")}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-px bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

          <ThemeToggle />
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={buttonClasses("primary", "hidden !min-h-11 !px-6 sm:inline-flex")}
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMenuPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" aria-hidden />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-bg lg:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {routes.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 + i * 0.04 }} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn("flex items-baseline justify-between py-[1.1rem] font-serif text-[2rem] leading-none font-light", isActive(pathname, item.href) ? "text-accent" : "text-fg")}
                  >
                    {item.label}
                    <span className="t-meta">{pad(i + 1)}</span>
                  </Link>
                </motion.li>
              ))}
              <li className="pt-6 pb-8">
                <a href={`mailto:${site.email}`} className={buttonClasses("primary", "w-full")}>
                  Email me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

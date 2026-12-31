import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[0.9375rem] font-medium tracking-[0.005em] whitespace-nowrap transition-[transform,background-color,border-color,filter] duration-300 hover:-translate-y-0.5 active:translate-y-0",
    variant === "primary" && "bg-(--btn-bg) text-(--btn-fg) hover:brightness-110",
    variant === "ghost" && "border border-line-strong text-fg hover:border-fg hover:bg-fg/[0.04]",
    className,
  );
}

type LinkButtonProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; variant?: Variant };

/** Internal paths use next/link (real route navigation); http(s) opens in a new tab; mailto stays plain. */
export function LinkButton({ variant = "primary", className, href, children, ...rest }: LinkButtonProps) {
  const classes = buttonClasses(variant, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}

/** Quiet inline link with an animated underline, for "view all" style links. */
export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex items-center gap-2 text-[0.9375rem] font-medium text-fg underline decoration-line-strong decoration-1 underline-offset-[7px] transition-colors hover:text-accent hover:decoration-accent",
        className,
      )}
    >
      {children}
    </Link>
  );
}

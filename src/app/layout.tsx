import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { MotionConfig } from "motion/react";
import { site, siteUrl } from "@/data/portfolio";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { StructuredData } from "@/components/layout/StructuredData";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-newsreader", display: "swap" });

const description = `${site.name} is a software engineer working across AI, machine learning and full-stack development. Computer Science and Engineering student at Chitkara University.`;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: `${site.name} — ${site.title}`, template: `%s | ${site.name}` },
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.github.url }],
  creator: site.name,
  keywords: [
    "Manan Syal",
    "Software Engineer",
    "AI/ML",
    "Machine Learning",
    "Full-Stack Developer",
    "Backend Engineering",
    "Chitkara University",
  ],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.title}`,
    description,
    siteName: site.name,
    url: siteUrl ?? undefined,
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#f4f0e7" },
  ],
};

// Runs before paint to avoid a theme flash. Dark is the default.
const themeScript = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <a href="#main" className="sr-only z-[60] rounded-full bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <StructuredData />
        </MotionConfig>
      </body>
    </html>
  );
}


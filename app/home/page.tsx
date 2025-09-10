"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Instagram } from "lucide-react";

// This component is designed for Next.js App Router at app/page.tsx
// Assumes shadcn/ui is installed and Button is available.
// Fonts: wire Playfair Display (display) + Inter (body) in app/layout.tsx
// Gradient: handled by absolutely-positioned radial layers.

export default function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-text">
      {/* Neon bloom / gradient blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-18%] bottom-[-28%] h-[135vmin] w-[135vmin] rounded-full opacity-90 blur-3xl [background:radial-gradient(75%_65%_at_60%_50%,#d946ef_0%,#a21caf_40%,#7c3aed_68%,transparent_70%)]"
      />
      {/* highlight sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[2%] top-[14%] h-[50vmin] w-[50vmin] rounded-full opacity-35 blur-2xl mix-blend-screen [background:radial-gradient(55%_45%_at_40%_50%,#ffffff,transparent_60%)]"
      />

      {/* Content container */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 sm:px-8">
        {/* Mark */}
        <DiamondMark />

        {/* Heading */}
        <h1 className="mt-8 text-6xl sm:text-7xl font-semibold tracking-tight text-2xl font-[var(--font-display)]">
          Jada Murray
        </h1>
        <p className="mt-3 text-xs sm:text-sm tracking-[0.35em] uppercase text-9xl">
          Software Developer
        </p>

        {/* CTA grid */}
        <div className="mt-14 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <LinkButton href="#" label="Company Website" />
          <LinkButton href="#" label="Company Portfolio" />
          <LinkButton href="#" label="Founders' Podcast" />
          <LinkButton href="#" label="Live Project" />
        </div>

        {/* Social */}
        <div className="mt-16 flex items-center gap-3 text-text">
          <Instagram className="h-5 w-5 text-text" />
          <span>@reallygreatsite</span>
        </div>
      </div>
    </main>
  );
}

function LinkButton({ href, label }: { href: string; label: string }) {
  return (
    <Button
      asChild
      variant="outline"
      className="group h-14 justify-between rounded-none border-accent bg-transparent/0 text-text hover:bg-transparent hover:border-accent-hover"
    >
      <a href={href} className="flex w-full items-center justify-between px-6">
        <span>{label}</span>
        <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" />
      </a>
    </Button>
  );
}

function DiamondMark() {
  return (
    <div className="relative h-8 w-8">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-45">
        <defs>
          <pattern id="dots" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="none" />
            <circle cx="3" cy="3" r="1" fill="#eadfd6" />
          </pattern>
        </defs>
        <rect x="10" y="10" width="80" height="80" fill="url(#dots)" stroke="#eadfd6" strokeWidth="1" />
      </svg>
    </div>
  );
}

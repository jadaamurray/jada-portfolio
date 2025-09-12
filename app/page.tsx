"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin } from "lucide-react";
import Background from "@/components/background";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { Input } from "@/components/ui/input";

export default function Landing() {
  return (
    <main>
      {/* Content container */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 sm:px-8 background:--background">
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
          <LinkButton href="#" label="Projects" />
          <LinkButton href="#" label="Education" />
          <LinkButton href="#" label="Experience" />
        </div>

        {/* Social */}
        <div className="mt-16 flex items-center gap-3 text-text">
          <Linkedin className="h-5 w-5 text-text" />
          <span>@socialmediaher</span>
        </div>

      <div
      >
        <Input type="" />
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

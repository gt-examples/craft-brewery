"use client";

import Link from "next/link";
import { useState } from "react";
import { T } from "gt-next";
import { LocaleSelector } from "gt-next/client";
import GitHubIcon from "./GitHubIcon";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-stone-950/90 backdrop-blur-sm border-b border-amber-900/30 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-amber-400 tracking-tight">
          <T>Copperline Brewing Co.</T>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <T>
            <Link href="/menu" className="text-stone-300 hover:text-amber-400 transition-colors font-medium">
              Menu
            </Link>
            <Link href="/events" className="text-stone-300 hover:text-amber-400 transition-colors font-medium">
              Events
            </Link>
            <Link href="/tour" className="text-stone-300 hover:text-amber-400 transition-colors font-medium">
              Brewery Tour
            </Link>
          </T>
          <GitHubIcon />
          <LocaleSelector />
        </div>

        <button
          className="md:hidden text-stone-300 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-amber-900/30 bg-stone-950 px-4 py-4 space-y-3">
          <T>
            <Link href="/menu" className="block text-stone-300 hover:text-amber-400 font-medium" onClick={() => setOpen(false)}>
              Menu
            </Link>
            <Link href="/events" className="block text-stone-300 hover:text-amber-400 font-medium" onClick={() => setOpen(false)}>
              Events
            </Link>
            <Link href="/tour" className="block text-stone-300 hover:text-amber-400 font-medium" onClick={() => setOpen(false)}>
              Brewery Tour
            </Link>
          </T>
          <div className="flex items-center gap-4 pt-2">
            <GitHubIcon />
            <LocaleSelector />
          </div>
        </div>
      )}
    </nav>
  );
}

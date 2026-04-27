"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Solutions", href: "#", hasDropdown: true },
  { label: "Features", href: "#", hasDropdown: false },
  { label: "Pricing", href: "#", hasDropdown: false },
  { label: "Blog", href: "#", hasDropdown: true },
  { label: "Restaurants", href: "#", hasDropdown: false },
  { label: "Food", href: "#", hasDropdown: true },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="w-full sticky top-0 z-50"
      style={{ background: "linear-gradient(#f5faf6 0% 100%)" }}
    >
      {/* Main Header Row */}
      <div
        className="mx-auto flex items-center justify-between px-6 py-3"
        style={{ maxWidth: "var(--content-wide)" }}
      >
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-1.5 shrink-0">
          <OliveLogo />
          <span
            className="text-xl font-bold tracking-tight"
            style={{
              color: "var(--color-primary)",
              fontFamily: "var(--font-body)",
            }}
          >
            live
          </span>
        </Link>

        {/* ── Desktop Nav ── */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-0.5 px-3 py-2 rounded-lg text-sm font-medium
                         hover:bg-black/5 transition-colors"
              style={{ color: "var(--color-text)" }}
            >
              {link.label}
              {link.hasDropdown && (
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  className="opacity-60 mt-px"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* ── Right Actions ── */}
        <div className="hidden md:flex items-center gap-2">
          {/* Sign in */}
          <Link
            href="/signin"
            className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-black/5 transition-colors"
            style={{ color: "var(--color-text)" }}
          >
            Sign in
          </Link>

          {/* Get Olive CTA */}
          <Link
            href="/get-started"
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold
                       rounded-full transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "var(--color-primary)",
              color: "#ffffff",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            Get Olive
            <ArrowRight size={15} strokeWidth={2.5} />
          </Link>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
          style={{ color: "var(--color-text)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 pb-4 pt-2 flex flex-col gap-1"
          style={{
            borderColor: "var(--color-divider)",
            background: "linear-gradient(#f5faf6 0% 100%)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg
                         text-sm font-medium hover:bg-black/5 transition-colors"
              style={{ color: "var(--color-text)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
              {link.hasDropdown && (
                <ChevronDown size={14} className="opacity-50" />
              )}
            </Link>
          ))}

          <div
            className="mt-3 flex flex-col gap-2 pt-3"
            style={{ borderTop: "1px solid var(--color-divider)" }}
          >
            <Link
              href="/signin"
              className="px-3 py-2.5 text-sm font-medium rounded-lg
                         hover:bg-black/5 transition-colors text-center"
              style={{ color: "var(--color-text)" }}
            >
              Sign in
            </Link>
            <Link
              href="/get-started"
              className="flex items-center justify-center gap-2 py-2.5 text-sm
                         font-semibold rounded-full transition-all"
              style={{ background: "var(--color-primary)", color: "#ffffff" }}
            >
              Get Olive <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

/* ── Inline SVG Logo (olive with face) ── */
function OliveLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-label="Olive logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Olive body */}
      <ellipse cx="16" cy="18" rx="10" ry="12" fill="rgb(37,54,18)" />
      {/* Highlight */}
      <ellipse
        cx="13"
        cy="13"
        rx="3"
        ry="4"
        fill="rgb(90,120,50)"
        opacity="0.5"
      />
      {/* Stem */}
      <path
        d="M16 6 C16 6 18 2 22 3"
        stroke="rgb(37,54,18)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Eyes */}
      <circle cx="13" cy="17" r="1.5" fill="white" />
      <circle cx="19" cy="17" r="1.5" fill="white" />
      <circle cx="13.5" cy="17.5" r="0.7" fill="rgb(37,54,18)" />
      <circle cx="19.5" cy="17.5" r="0.7" fill="rgb(37,54,18)" />
      {/* Smile */}
      <path
        d="M13 21 Q16 23.5 19 21"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

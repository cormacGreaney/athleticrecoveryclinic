"use client";

import { useEffect, useState } from "react";
import { corporate, corporateNav } from "../../config/corporate";
import { Wordmark } from "../Logo";

const sectionLinks = corporateNav.filter((link) => link.href !== "#enquire");

export function CorporateNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
        scrolled || open
          ? "bg-arc-navy/80 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href={corporate.path}
          className="inline-flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arc-green/70"
          aria-label="Athletic Recovery Clinic Corporate Bookings"
        >
          <Wordmark compact priority />
          <span className="hidden border-l border-white/15 pl-3 text-[0.68rem] font-semibold tracking-[0.18em] text-white/50 uppercase sm:inline">
            Corporate Bookings
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Corporate">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.95rem] font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/"
            className="text-sm font-medium text-white/60 transition-colors hover:text-white"
          >
            Clinic site
          </a>
          <a href="#enquire" className="btn-primary">
            Enquire
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white lg:hidden"
          aria-expanded={open}
          aria-controls="corporate-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-[1.5px] w-5 bg-white transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-[1.5px] w-5 bg-white transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="corporate-nav"
        hidden={!open}
        className={`lg:hidden ${open ? "block" : "hidden"}`}
      >
        <nav
          className="flex min-h-[calc(100dvh-4.25rem-env(safe-area-inset-top))] flex-col bg-arc-navy/95 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl"
          aria-label="Corporate mobile"
        >
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center border-b border-white/8 font-display text-2xl font-medium tracking-tight text-white"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#enquire"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Enquire
            </a>
            <a href="/" className="btn-secondary w-full">
              Clinic site
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

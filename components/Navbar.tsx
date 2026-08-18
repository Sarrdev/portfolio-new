"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Se ferme automatiquement si la fenêtre repasse en largeur desktop.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    // Le rideau mobile est un frère du header (pas un enfant) : le header porte
    // un backdrop-blur en <header>, or `backdrop-filter`/`filter`/`transform`
    // créent un nouveau containing block CSS qui casserait le `position: fixed`
    // du rideau s'il était imbriqué dedans.
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-paper/95 backdrop-blur-sm"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="container-edit flex h-16 items-center justify-between sm:h-20">
        <Link
          href="/"
          data-cursor="link"
          className="font-mono text-sm font-medium tracking-tight"
          aria-label={`${profile.name} — accueil`}
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Navigation principale">
          {navigation.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              data-cursor="link"
              className="group flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              <span className="font-mono text-[10px] text-ink-faint">
                0{i + 1}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/#contact"
            data-cursor="link"
            className="inline-flex items-center gap-2 border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
          >
            Discutons
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="relative z-[60] flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={cn(
              "h-px w-5 bg-ink transition-transform duration-300",
              open && "translate-y-[3px] rotate-45"
            )}
          />
          <span
            className={cn(
              "h-px w-5 bg-ink transition-transform duration-300",
              open && "-translate-y-[3px] -rotate-45"
            )}
          />
        </button>
      </div>
    </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open ? true : undefined}
        className={cn(
          "fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-paper px-6 pb-10 pt-8 transition-opacity duration-300 ease-out sm:top-20 md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
          {navigation.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 border-b border-line py-5 font-display text-3xl"
            >
              <span className="font-mono text-xs text-ink-faint">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#contact"
          onClick={() => setOpen(false)}
          className="mt-10 inline-flex w-full shrink-0 items-center justify-center border border-ink py-4 text-sm"
        >
          Let&apos;s talk
        </Link>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, FolderClosed, Home, Menu, UserRound, X } from "lucide-react";

const LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: UserRound },
  { href: "/projects", label: "Projects", icon: FolderClosed },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[var(--paper)] border-b-[1.5px] border-[var(--ink)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Ziyad home"
          className="group font-black text-2xl sm:text-[28px] tracking-tighter"
        >
          ziyad
          <span className="inline-block text-[var(--red)] transition-transform duration-200 group-hover:-translate-y-1">
            .
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-6">
          {LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className="nav-link"
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="paper-btn text-xs sm:text-sm">
            Let&apos;s talk
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-md border-[1.5px] border-[var(--ink)] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t-[1.5px] border-[var(--ink)] bg-[var(--paper)] px-5 py-4 flex flex-col gap-2"
        >
          {LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                onClick={() => setMenuOpen(false)}
                className="nav-link w-fit"
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

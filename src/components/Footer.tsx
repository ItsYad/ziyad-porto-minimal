import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="max-w-5xl w-[88%] mx-auto border-t-[1.5px] border-[var(--ink)] py-7 flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
      <span>© 2026 Ziyad Raziq</span>
      <div className="flex flex-wrap items-center gap-4">
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold hover:text-[var(--blue)] transition-colors py-2"
        >
          Let&apos;s talk
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <a
          href="https://itsyad.github.io/ziyad-raziq-portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center text-sm text-[var(--ink)]/70 underline underline-offset-4 hover:text-[var(--blue)] transition-colors py-2"
        >
          Arsip Lengkap
        </a>
      </div>
    </footer>
  );
}

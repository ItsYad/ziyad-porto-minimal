import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="max-w-5xl w-[88%] mx-auto border-t-[1.5px] border-[var(--ink)] py-7 flex flex-wrap items-center justify-between gap-4 font-mono text-sm">
      <span>© 2026 Ziyad Raziq</span>
      <div className="flex items-center gap-3">
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--blue)] transition-colors py-2"
        >
          Let&apos;s talk
          <ArrowUpRight className="w-4 h-4" />
        </Link>
        <a
          href="https://itsyad.github.io/ziyad-raziq-portfolio/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hidden gem: Main Archive Portfolio"
          title="Hidden Gem"
          className="inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-full text-base opacity-45 hover:opacity-100 hover:text-[var(--blue)] transition-all"
        >
          ✦
        </a>
      </div>
    </footer>
  );
}

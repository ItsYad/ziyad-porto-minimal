"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { profileData } from "@/data/profile";
import { asset } from "@/lib/assetPath";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.open(`mailto:${profileData.email}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className="max-w-5xl w-[88%] mx-auto py-14 sm:py-20">
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-12">
        Let&apos;s talk
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Yellow Sticky Note + Direct Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 bg-[var(--yellow)] border-2 border-[var(--ink)] shadow-[4px_4px_0_var(--ink)]">
            <p className="text-lg font-medium leading-relaxed">
              Open for software engineering internships, backend/web projects,
              and student venture collaborations.
            </p>
            <p className="font-mono text-xs mt-4 text-[var(--muted)]">
              Based in Surabaya, Indonesia
            </p>
          </div>

          <div className="flex flex-col gap-3 font-mono text-sm">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--blue)] py-1"
            >
              {profileData.email}
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--blue)] py-1"
            >
              GitHub (@{profileData.githubHandle})
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={profileData.linktreeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--blue)] py-1"
            >
              Linktree
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={asset("/CV_Ziyad_Raziq.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[var(--blue)] py-1"
            >
              Download CV (PDF)
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right: Tactile Message Composer */}
        <div className="lg:col-span-7 border-2 border-[var(--ink)] bg-[var(--surface)] shadow-[5px_5px_0_var(--ink)]">
          <div className="flex items-center justify-between px-5 py-3 bg-[var(--blue)] text-white border-b-2 border-[var(--ink)] font-mono text-sm font-semibold">
            <span>New message</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#ff8978]" />
              <span className="w-2.5 h-2.5 bg-[var(--yellow)]" />
              <span className="w-2.5 h-2.5 bg-white" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="grid gap-1.5 font-mono text-xs font-semibold">
                Name
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2.5 bg-[var(--paper)] border border-[var(--ink)]/50 rounded font-sans text-sm focus:outline-2 focus:outline-[var(--blue)]"
                />
              </label>

              <label className="grid gap-1.5 font-mono text-xs font-semibold">
                Email
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2.5 bg-[var(--paper)] border border-[var(--ink)]/50 rounded font-sans text-sm focus:outline-2 focus:outline-[var(--blue)]"
                />
              </label>
            </div>

            <label className="grid gap-1.5 font-mono text-xs font-semibold">
              Message
              <textarea
                rows={4}
                required
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="px-3 py-2.5 bg-[var(--paper)] border border-[var(--ink)]/50 rounded font-sans text-sm focus:outline-2 focus:outline-[var(--blue)] resize-y"
              />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="paper-btn-primary text-sm">
                <Send className="w-4 h-4" />
                Send message
              </button>

              {sent && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Email draft opened.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

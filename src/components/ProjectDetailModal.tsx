"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1E1D19]/70 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border-2 border-[var(--ink)] bg-[var(--paper)] p-6 sm:p-8 shadow-[8px_8px_0_var(--ink)] relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-11 h-11 rounded-md border-2 border-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--yellow)] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {project.screenshots?.[0]?.src && (
          <div className="mb-5 rounded-lg overflow-hidden border-2 border-[var(--ink)] bg-[var(--surface)]">
            <img
              src={asset(project.screenshots[0].src)}
              alt={project.title.en}
              className="w-full max-h-64 object-cover object-top"
            />
          </div>
        )}

        <span className="font-mono text-xs uppercase tracking-wider text-[var(--blue)] font-semibold">
          {project.number} · {project.categoryLabel.en}
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
          {project.title.en}
        </h3>
        <p className="text-sm sm:text-base text-[var(--muted)] mt-3 leading-relaxed">
          {project.concept.en}
        </p>

        <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded border border-[var(--ink)]/30 bg-[var(--surface)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.features && project.features.en.length > 0 && (
          <div className="mt-6">
            <h4 className="font-mono text-xs uppercase tracking-wider font-bold mb-2">
              Key Features
            </h4>
            <ul className="space-y-1.5 text-sm text-[var(--muted)] list-disc pl-5">
              {project.features.en.map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </div>
        )}

        {project.architectureNotes && (
          <div className="mt-5 p-4 rounded-lg border border-[var(--ink)]/30 bg-[var(--surface)] text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            <span className="font-mono text-xs font-bold text-[var(--ink)] block mb-1">
              Architecture
            </span>
            {project.architectureNotes.en}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-btn-primary text-sm"
            >
              View on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-btn text-sm"
            >
              Live Demo
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

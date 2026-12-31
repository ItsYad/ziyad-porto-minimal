"use client";

import { ArrowUpRight, Layers } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { asset } from "@/lib/assetPath";

interface FolderProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function FolderProjectCard({ project, onSelect }: FolderProjectCardProps) {
  const thumb = project.screenshots?.[0]?.src;

  return (
    <article className="flex flex-col">
      {/* Tactile Folder Visual */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group relative text-left cursor-pointer focus:outline-none pt-6"
      >
        {/* Top Folder Tab */}
        <div className="inline-flex items-center px-3.5 py-1 rounded-t-lg border-2 border-b-0 border-[var(--ink)] bg-[var(--yellow)] font-mono text-xs font-bold tracking-tight">
          {project.number} · {project.categoryLabel.en}
        </div>

        {/* Folder Body */}
        <div className="relative h-56 sm:h-64 w-full rounded-b-xl rounded-tr-xl border-2 border-[var(--ink)] bg-[var(--surface)] overflow-hidden shadow-[4px_4px_0_var(--ink)] transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:shadow-[6px_6px_0_var(--ink)]">
          {thumb ? (
            <img
              src={asset(thumb)}
              alt={project.title.en}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full bg-[#1E1D19] text-[#FAF8EF] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#FAF8EF]/10 text-[var(--yellow)]">
                  {project.projectType.en}
                </span>
                <Layers className="w-4 h-4 text-[var(--yellow)]" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#FAF8EF]/70">
                  {project.context?.en}
                </p>
                <p className="text-xl font-bold mt-1">{project.title.en}</p>
              </div>
            </div>
          )}
        </div>
      </button>

      {/* Project Title & Description */}
      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mt-5">
        {project.title.en}
      </h3>
      <p className="mt-2 text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
        {project.concept.en}
      </p>

      {/* Tech Stack Pills */}
      <ul className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
        {project.technologies.slice(0, 4).map((tech) => (
          <li
            key={tech}
            className="px-2.5 py-1 rounded border border-[var(--ink)]/30 bg-[var(--surface)]"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* Action Links */}
      <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-sm">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="font-semibold underline underline-offset-4 hover:text-[var(--blue)] cursor-pointer py-1"
        >
          View details
        </button>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold hover:text-[var(--blue)] py-1"
          >
            View on GitHub
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </article>
  );
}

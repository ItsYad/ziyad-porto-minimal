"use client";

import { useState } from "react";
import { projectCategories, projectsData } from "@/data/projects";
import { ProjectCategoryId, ProjectItem } from "@/types/portfolio";
import { FolderProjectCard } from "@/components/FolderProjectCard";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategoryId>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered =
    category === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === category);

  return (
    <main className="max-w-5xl w-[88%] mx-auto py-14 sm:py-20">
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-8">
        Projects
      </h1>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-12">
        {projectCategories.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`px-3.5 py-2 min-h-[44px] rounded-md font-mono text-xs font-semibold border-[1.5px] border-[var(--ink)] transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--ink)] text-[var(--surface)]"
                  : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--yellow)]"
              }`}
            >
              {cat.label.en}
            </button>
          );
        })}
      </div>

      {/* 2-Column Folder Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-14">
        {filtered.map((project) => (
          <FolderProjectCard
            key={project.id}
            project={project}
            onSelect={setSelected}
          />
        ))}
      </div>

      <ProjectDetailModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </main>
  );
}

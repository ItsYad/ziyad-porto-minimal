"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { FolderProjectCard } from "@/components/FolderProjectCard";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { ProjectItem } from "@/types/portfolio";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      setTimeStr(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Jakarta",
        })
      );
    };
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  const featuredProjects = projectsData.slice(0, 4);

  return (
    <main>
      {/* Clean Minimalist Hero */}
      <section className="min-h-[calc(100svh-72px)] border-b-[1.5px] border-[var(--ink)] flex flex-col justify-between px-5 sm:px-8 py-10">
        <div className="my-auto max-w-2xl mx-auto text-center">
          <div className="inline-block mb-6 px-3 py-1 rounded border-[1.5px] border-[var(--ink)] bg-[var(--yellow)] font-mono text-xs font-bold -rotate-2">
            Hi, I&apos;m Ziyad Raziq
          </div>

          <h1 className="block">
            <span className="inline-block px-4 py-1 bg-[var(--blue)] text-[var(--surface)] font-black text-6xl sm:text-8xl tracking-tighter shadow-[6px_6px_0_var(--yellow)] -rotate-2 select-text">
              ZIYAD
            </span>
          </h1>

          <p className="mt-8 text-lg sm:text-2xl font-medium tracking-tight leading-relaxed text-[var(--ink)]">
            Software Engineering student at{" "}
            <span className="text-[var(--blue)] font-semibold">ITS Surabaya</span>.
            Building backend systems, leading Flexoo Software House, and driving
            student ventures.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <Link href="/projects" className="paper-btn-primary">
              View projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about" className="paper-btn">
              About me
            </Link>
          </div>
        </div>

        {/* Bottom Meta Strip */}
        <div className="max-w-6xl w-full mx-auto flex items-center justify-between font-mono text-xs text-[var(--muted)] pt-6">
          <span>Surabaya, ID</span>
          <a href="#selected" className="hidden sm:inline hover:text-[var(--blue)] py-2">
            Selected work ↓
          </a>
          <span>{timeStr ? `${timeStr} WIB` : "WIB"}</span>
        </div>
      </section>

      {/* Selected Projects Section */}
      <section id="selected" className="max-w-5xl w-[88%] mx-auto py-16 sm:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-12">
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            Selected projects
          </h2>
          <Link
            href="/projects"
            className="font-mono text-sm font-semibold underline underline-offset-4 hover:text-[var(--blue)] py-2"
          >
            All {projectsData.length} projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-14">
          {featuredProjects.map((project) => (
            <FolderProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

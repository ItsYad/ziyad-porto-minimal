import { ArrowUpRight, FileText } from "lucide-react";
import { profileData } from "@/data/profile";
import { majorExperiences } from "@/data/experiences";
import { achievementsData } from "@/data/achievements";
import { skillCategories } from "@/data/skills";
import { asset } from "@/lib/assetPath";

export default function AboutPage() {
  return (
    <main className="max-w-5xl w-[88%] mx-auto py-14 sm:py-20 space-y-20">
      {/* Top 2-Column About + Polaroid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            About
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed text-[var(--ink)]">
            I&apos;m{" "}
            <span className="font-semibold">{profileData.fullName}</span>, an
            undergraduate Software Engineering student at{" "}
            <span className="text-[var(--blue)] font-semibold">
              Institut Teknologi Sepuluh Nopember (ITS)
            </span>{" "}
            in Surabaya.
          </p>

          <p className="text-base leading-relaxed text-[var(--muted)]">
            My work sits at the intersection of software engineering, leadership,
            and business execution. Alongside building backend APIs and web
            applications, I lead Flexoo Software House and the R&amp;D Bureau at
            EDD HMTC ITS.
          </p>

          <div className="pt-2">
            <a
              href={asset("/CV_Ziyad_Raziq.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-btn-primary"
            >
              <FileText className="w-4 h-4" />
              View CV (PDF)
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Tactile Polaroid Photo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="polaroid w-64 sm:w-72">
            <div className="aspect-[4/4.4] overflow-hidden border border-[var(--ink)]/20 bg-[var(--surface)]">
              <img
                src={asset("/images/profile/about-editorial.jpg")}
                alt={profileData.fullName}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs text-center text-[var(--muted)]">
              ITS Surabaya · RPL &apos;24
            </p>
          </div>
        </div>
      </section>

      {/* Education & Experience Timeline */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t-[1.5px] border-[var(--ink)]">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Education
          </h2>
          <ul className="paper-timeline">
            <li>
              <p className="font-mono text-xs text-[var(--blue)] font-semibold">
                2024 to Present
              </p>
              <h3 className="text-lg font-bold mt-0.5">
                Institut Teknologi Sepuluh Nopember (ITS)
              </h3>
              <p className="text-sm text-[var(--muted)]">
                B.Sc. in Software Engineering (FTEIC)
              </p>
            </li>
            <li>
              <p className="font-mono text-xs text-[var(--blue)] font-semibold">
                2021 to 2024
              </p>
              <h3 className="text-lg font-bold mt-0.5">SMA Negeri 20 Batam</h3>
              <p className="text-sm text-[var(--muted)]">
                Mathematics &amp; Natural Sciences, Student Council President
              </p>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Leadership &amp; Roles
          </h2>
          <ul className="paper-timeline">
            {majorExperiences.map((exp) => (
              <li key={exp.id}>
                <p className="font-mono text-xs text-[var(--blue)] font-semibold">
                  {exp.period.en}
                </p>
                <h3 className="text-lg font-bold mt-0.5">
                  {exp.organization}
                </h3>
                <p className="text-sm font-medium">{exp.position.en}</p>
                <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                  {exp.description.en}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected Honors */}
      <section className="pt-8 border-t-[1.5px] border-[var(--ink)]">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Honors &amp; Achievements
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievementsData.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-lg border-2 border-[var(--ink)] bg-[var(--surface)]"
            >
              <span className="font-mono text-xs font-bold text-[var(--blue)]">
                {item.number} · {item.issuer}
              </span>
              <h3 className="text-lg font-bold mt-1">{item.title.en}</h3>
              <p className="font-mono text-xs text-[var(--muted)] mt-1">
                {item.dateOrYear.en}
              </p>
              <p className="text-xs text-[var(--muted)] mt-2.5 leading-relaxed">
                {item.detail.en}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="pt-8 border-t-[1.5px] border-[var(--ink)]">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
          Skills &amp; Tools
        </h2>
        <div className="flex flex-wrap gap-3">
          {skillCategories
            .flatMap((cat) => cat.skills.en)
            .map((skill, idx) => (
              <span
                key={skill}
                className={`font-mono text-sm font-semibold px-3.5 py-1.5 border-[1.5px] border-[var(--ink)] transition-transform hover:rotate-0 ${
                  idx % 2 === 0
                    ? "bg-[var(--yellow)] -rotate-1"
                    : "bg-[var(--blue)] text-white rotate-1"
                }`}
              >
                {skill}
              </span>
            ))}
        </div>
      </section>
    </main>
  );
}

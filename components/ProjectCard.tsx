import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const isXl = project.size === "xl";
  const content = (
    <>
      <ProjectVisual
        variant={project.visual}
        image={project.image}
        priority={isXl}
        sizes={isXl ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
      />

      <div className="mt-5 flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            {project.category}
          </p>
          <p className="font-mono text-[11px] text-ink-faint">{project.year}</p>
        </div>

        <h3
          className={cn(
            "font-display tracking-tight",
            isXl ? "text-3xl sm:text-4xl" : "text-2xl"
          )}
        >
          {project.name}
        </h3>

        <p className="max-w-md text-sm leading-relaxed text-ink-soft">
          {project.description}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          {project.tech.map((t) => (
            <span key={t} className="font-mono text-[11px] text-ink-faint">
              {t}
            </span>
          ))}
        </div>

        {project.isCaseStudy ? (
          <span className="mt-2 inline-flex items-center gap-2 text-sm text-ink">
            Étude de cas
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
        ) : (
          <span className="mt-2 inline-flex items-center gap-2 text-sm text-ink-faint">
            Concept — exploration libre
          </span>
        )}
      </div>
    </>
  );

  if (project.isCaseStudy) {
    return (
      <Reveal as="li" className={className}>
        <Link
          href={`/work/${project.slug}`}
          data-cursor="link"
          className="group block focus-visible:outline-none"
          aria-label={`Voir l'étude de cas : ${project.name}`}
        >
          {content}
        </Link>
      </Reveal>
    );
  }

  return (
    <Reveal as="li" className={className}>
      <div className="group block" aria-label={project.name}>
        {content}
      </div>
    </Reveal>
  );
}

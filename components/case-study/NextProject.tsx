import Link from "next/link";
import type { Project } from "@/data/projects";

export function NextProject({ project }: { project: Project }) {
  return (
    <section className="border-t border-line">
      <Link
        href={`/work/${project.slug}`}
        data-cursor="link"
        className="group container-edit flex flex-col gap-4 py-20 sm:py-28"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Projet suivant
        </p>
        <span className="flex items-center gap-4 font-display text-4xl tracking-tight sm:text-6xl">
          {project.name}
          <span
            aria-hidden
            className="text-3xl transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl"
          >
            →
          </span>
        </span>
      </Link>
    </section>
  );
}

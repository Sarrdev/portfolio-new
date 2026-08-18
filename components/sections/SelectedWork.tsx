import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";

const spanBySize: Record<string, string> = {
  xl: "col-span-12",
  lg: "col-span-12 sm:col-span-7",
  md: "col-span-12 sm:col-span-5",
};

export function SelectedWork() {
  return (
    <section id="work" className="container-edit py-24 sm:py-32">
      <SectionHeader
        eyebrow="Projets sélectionnés"
        title="Des produits conçus et développés de bout en bout."
        description="Une sélection de projets réels et de prototypes, choisis pour ce qu'ils montrent de ma manière de penser un problème avant de le coder."
        align="split"
      />

      <ul className="mt-16 grid grid-cols-12 gap-x-8 gap-y-16 sm:mt-20 sm:gap-y-20">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            className={spanBySize[project.size]}
          />
        ))}
      </ul>
    </section>
  );
}

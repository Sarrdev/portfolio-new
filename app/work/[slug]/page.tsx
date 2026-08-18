import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectVisual } from "@/components/ProjectVisual";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { NextProject } from "@/components/case-study/NextProject";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return projects.filter((p) => p.isCaseStudy).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.description,
    },
  };
}

export default async function CaseStudyPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);

  if (!project || !project.isCaseStudy || !project.caseStudy) {
    notFound();
  }

  const cs = project.caseStudy;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const next =
    projects
      .slice(currentIndex + 1)
      .find((p) => p.isCaseStudy) ??
    projects.find((p) => p.isCaseStudy && p.slug !== slug);

  return (
    <>
      <article>
        <header className="container-edit pb-16 pt-28 sm:pt-32">
          <Reveal>
            <Link
              href="/#work"
              data-cursor="link"
              className="inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
            >
              ← Travaux
            </Link>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {project.category} — {project.year}
            </p>
            <h1 className="mt-4 max-w-3xl text-balance font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
              {project.name}
            </h1>
            <p className="mt-8 max-w-xl text-balance text-lg leading-relaxed text-ink-soft">
              {project.description}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Rôle
                </dt>
                <dd className="mt-2 text-sm">{cs.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Durée
                </dt>
                <dd className="mt-2 text-sm">{cs.duration}</dd>
              </div>
              <div className="col-span-2 sm:col-span-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Technologies
                </dt>
                <dd className="mt-2 text-sm">{project.tech.join(" · ")}</dd>
              </div>
            </dl>
          </Reveal>
        </header>

        <Reveal className="container-edit">
          <ProjectVisual
            variant={project.visual}
            image={project.image}
            className="aspect-[16/9]"
            priority
            sizes="100vw"
          />
        </Reveal>

        <ol className="container-edit mt-4">
          <CaseStudySection index="01" title="Aperçu">
            <p className="leading-relaxed">{cs.overview}</p>
          </CaseStudySection>

          <CaseStudySection index="02" title="Le problème">
            <p className="leading-relaxed">{cs.problem}</p>
          </CaseStudySection>

          <CaseStudySection index="03" title="L'approche">
            <p className="leading-relaxed">{cs.approach}</p>
          </CaseStudySection>

          <CaseStudySection index="04" title="Réflexion UX / Produit">
            <ul className="flex flex-col gap-3">
              {cs.uxThinking.map((item) => (
                <li key={item} className="leading-relaxed">
                  — {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection index="05" title="Design">
            <ul className="flex flex-col gap-3">
              {cs.design.map((item) => (
                <li key={item} className="leading-relaxed">
                  — {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection index="06" title="Développement">
            <ul className="flex flex-col gap-3">
              {cs.development.map((item) => (
                <li key={item} className="leading-relaxed">
                  — {item}
                </li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection index="07" title="Résultat">
            <p className="leading-relaxed">{cs.result}</p>
          </CaseStudySection>
        </ol>
      </article>

      {next && <NextProject project={next} />}
    </>
  );
}

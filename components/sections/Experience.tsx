import { experience } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="container-edit py-24 sm:py-32">
        <SectionHeader
          eyebrow="Parcours"
          title="Un parcours construit projet après projet."
        />

        <ol className="mt-16 flex flex-col sm:mt-20">
          {experience.map((entry, i) => (
            <Reveal as="li" key={entry.company + entry.period} delay={i * 60}>
              <div className="grid grid-cols-1 gap-3 border-t border-line py-8 sm:grid-cols-12 sm:gap-8 sm:py-10">
                <p className="font-mono text-sm text-ink-faint sm:col-span-3">
                  {entry.period}
                </p>

                <div className="sm:col-span-4">
                  <h3 className="font-display text-2xl tracking-tight">
                    {entry.company}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{entry.role}</p>
                </div>

                <div className="sm:col-span-5">
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {entry.description}
                  </p>
                  {/* <ul className="mt-3 flex flex-col gap-1.5">
                    {entry.responsibilities.map((r) => (
                      <li key={r} className="text-sm text-ink-soft">
                        — {r}
                      </li>
                    ))}
                  </ul> */}
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {entry.tech.map((t) => (
                      <span key={t} className="font-mono text-[11px] text-ink-faint">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

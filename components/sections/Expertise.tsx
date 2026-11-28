import { skillGroups } from "@/data/skills";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Expertise() {
  return (
    <section className="border-t border-line">
      <div className="container-edit py-24 sm:py-32">
        <SectionHeader
          eyebrow="Expertise"
          title="Ce que je sais réellement faire."
          // description="Organisé autour de ce qui sert un produit, pas d'une liste de logos."
          align="split"
        />

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 60} className="border-t border-line pt-6">
              <p className="font-mono text-xs text-ink-faint">{group.index}</p>
              <h3 className="mt-3 font-display text-xl tracking-tight">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-ink-soft">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { processSteps } from "@/data/process";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/Reveal";

export function Process() {
  return (
    <section className="border-t border-line bg-paper-elevated">
      <div className="container-edit py-24 sm:py-32">
        <SectionHeader eyebrow="Méthode" title="Du problème au produit." />

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 70}>
              <p className="font-mono text-sm text-accent">{step.index}</p>
              <h3 className="mt-4 font-display text-2xl tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

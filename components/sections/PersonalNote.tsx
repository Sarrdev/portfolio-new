import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function PersonalNote() {
  return (
    <section className="border-t border-line">
      <div className="container-edit py-24 sm:py-32">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {profile.outsideCode.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              {profile.outsideCode.title}
            </h2>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-7 lg:col-start-6">
            {profile.outsideCode.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="max-w-xl text-balance leading-relaxed text-ink-soft">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

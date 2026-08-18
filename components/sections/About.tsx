import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line">
      <div className="container-edit grid grid-cols-1 gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {profile.about.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[1.1] tracking-tight sm:text-5xl">
              {profile.about.title}
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-10">
            <div className="relative aspect-[4/5] w-full max-w-xs overflow-hidden border border-line bg-paper-elevated">
              <Image
                src="/images/projects/sarr/sarr_portfolio_portrait.png"
                alt={`Portrait de ${profile.name}, ${profile.role}.`}
                fill
                sizes="(min-width: 1024px) 320px, 60vw"
                className="object-cover"
              />
            </div>

            <a
              href={profile.resume.url}
              download={profile.resume.filename}
              data-cursor="link"
              className="group mt-4 flex w-full max-w-xs items-center justify-between gap-3 border border-line px-5 py-3.5 text-sm text-ink transition-colors hover:border-ink"
            >
              Télécharger le CV
              <span
                aria-hidden
                className="text-ink-faint transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="flex flex-col gap-6">
            {profile.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="max-w-2xl text-balance text-lg leading-relaxed text-ink-soft">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={260}>
            <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Basé à
                </dt>
                <dd className="mt-2 text-sm">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Expérience
                </dt>
                <dd className="mt-2 text-sm">{profile.experienceYears} ans</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  Focus
                </dt>
                <dd className="mt-2 text-sm">{profile.focus}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

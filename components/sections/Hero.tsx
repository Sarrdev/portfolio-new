import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section className="container-edit flex min-h-[92svh] flex-col justify-between pb-16 pt-28 sm:pt-32">
      <div>
        {/* <Reveal>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {profile.hero.label}
          </p>
        </Reveal> */}

        <Reveal delay={80}>
          <h1 className="mt-8 max-w-4xl text-balance font-display text-[2.6rem] font-normal leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.75rem]">
            {profile.hero.title}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 max-w-md text-balance text-lg leading-relaxed text-ink-soft">
            {profile.hero.description}
          </p>
        </Reveal>

        <Reveal delay={220}>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                Basé à
              </dt>
              <dd className="mt-1.5">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                Disponibilité
              </dt>
              <dd className="mt-1.5">{profile.availability}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                Stack
              </dt>
              <dd className="mt-1.5">{profile.stack.join(" · ")}</dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <Reveal delay={280} className="mt-20">
        <a
          href="#work"
          data-cursor="link"
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink">
            <span aria-hidden className="translate-y-0 transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </span>
          {profile.hero.scrollLabel}
        </a>
      </Reveal>
    </section>
  );
}

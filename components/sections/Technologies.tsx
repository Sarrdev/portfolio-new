import { technologies } from "@/data/skills";
import { Reveal } from "@/components/Reveal";

export function Technologies() {
  return (
    <section className="border-t border-line">
      <div className="container-edit py-16 sm:py-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            Technologies
          </p>
        </Reveal>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-4 sm:gap-x-10">
          {technologies.map((tech, i) => (
            <Reveal key={tech} as="li" delay={i * 30}>
              <span
                data-cursor="link"
                tabIndex={0}
                className="group inline-flex cursor-default items-baseline gap-2 font-mono text-sm tracking-tight text-ink-faint transition-colors duration-300 hover:text-ink focus-visible:text-ink"
              >
                <span aria-hidden className="text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  /
                </span>
                {tech}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

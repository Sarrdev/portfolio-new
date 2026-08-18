import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface CaseStudySectionProps {
  index: string;
  title: string;
  children: ReactNode;
}

export function CaseStudySection({ index, title, children }: CaseStudySectionProps) {
  return (
    <Reveal as="li">
      <div className="grid grid-cols-1 gap-6 border-t border-line py-12 sm:grid-cols-12 sm:gap-8 sm:py-16">
        <div className="sm:col-span-3">
          <p className="font-mono text-xs text-ink-faint">{index}</p>
          <h2 className="mt-3 font-display text-2xl tracking-tight sm:text-3xl">
            {title}
          </h2>
        </div>
        <div className="max-w-2xl text-ink-soft sm:col-span-8 sm:col-start-5">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

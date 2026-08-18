import Image from "next/image";
import type { ProjectImage, ProjectVisual as ProjectVisualType } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  variant: ProjectVisualType;
  image?: ProjectImage;
  className?: string;
  /** À réserver à la visuelle la plus haute de la page (LCP probable). */
  priority?: boolean;
  sizes?: string;
}

/**
 * Vitrine produit : une vraie capture quand elle existe, encadrée sobrement
 * pour rester cohérente avec le reste du système ; à défaut, une composition
 * abstraite stylisée (le projet expérimental n'a pas d'écran à montrer, ce
 * qui souligne d'ailleurs son statut de concept plutôt que de produit livré).
 */
export function ProjectVisual({ variant, image, className, priority, sizes }: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden border border-line bg-paper-elevated",
        className
      )}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          className="object-cover"
        />
      ) : (
        <>
          {variant === "dashboard" && <DashboardVisual />}
          {variant === "mobile" && <MobileVisual />}
          {variant === "social" && <SocialVisual />}
          {variant === "experimental" && <ExperimentalVisual />}
        </>
      )}
    </div>
  );
}

function DashboardVisual() {
  const bars = [38, 62, 44, 80, 56, 70, 30];
  return (
    <div className="flex h-full w-full flex-col p-3 sm:p-4">
      <div className="flex items-center gap-1.5 border-b border-line pb-3">
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-faint" />
        <div className="ml-3 h-2 w-24 bg-line" />
      </div>
      <div className="mt-3 flex flex-1 gap-3">
        <div className="hidden w-1/5 flex-col gap-2 sm:flex">
          <div className="h-2 w-full bg-accent-soft" />
          <div className="h-2 w-4/5 bg-line" />
          <div className="h-2 w-full bg-line" />
          <div className="h-2 w-3/5 bg-line" />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-1.5 border border-line p-2">
                <div className="h-1.5 w-3/5 bg-line" />
                <div className="h-3 w-2/5 bg-ink/70" />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 border border-line p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className={cn("flex-1 rounded-[1px]", i === 3 ? "bg-accent" : "bg-line-strong")}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center py-4">
      <div className="flex h-full w-[46%] min-w-[120px] flex-col border border-line bg-paper p-2.5 sm:p-3">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-line-strong" />
        <div className="flex items-center justify-between">
          <div className="h-2 w-14 bg-line" />
          <div className="h-3.5 w-3.5 rounded-full bg-accent-soft" />
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2 border-b border-line pb-2.5">
              <div className="h-5 w-5 shrink-0 rounded-full bg-line" />
              <div className="flex w-full flex-col gap-1">
                <div className="h-1.5 w-4/5 bg-line" />
                <div className="h-1.5 w-2/5 bg-line/60" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto h-6 w-full bg-accent" />
      </div>
    </div>
  );
}

function SocialVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2.5 p-4 sm:p-5">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex items-center gap-3 border border-line bg-paper p-3"
        >
          <div
            className={cn(
              "h-8 w-8 shrink-0 rounded-full border",
              i === 1 ? "border-accent bg-accent-soft" : "border-line bg-line/40"
            )}
          />
          <div className="flex w-full flex-col gap-1.5">
            <div className="h-1.5 w-3/5 bg-line" />
            <div className="h-1.5 w-2/5 bg-line/60" />
          </div>
          <div className="h-4 w-10 shrink-0 border border-line" />
        </div>
      ))}
    </div>
  );
}

function ExperimentalVisual() {
  return (
    <div className="relative h-full w-full p-4 sm:p-5">
      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 100 75"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="0" y1="75" x2="100" y2="0" stroke="var(--line-strong)" strokeWidth="0.5" />
        <line x1="20" y1="0" x2="20" y2="75" stroke="var(--line)" strokeWidth="0.4" />
        <line x1="0" y1="40" x2="100" y2="40" stroke="var(--line)" strokeWidth="0.4" />
      </svg>
      <div className="relative grid h-full grid-cols-4 grid-rows-3 gap-2">
        <div className="col-span-2 row-span-2 border border-line bg-paper" />
        <div className="col-span-2 row-span-1 border border-line bg-ink/5" />
        <div className="col-span-1 row-span-2 border border-accent bg-accent-soft" />
        <div className="col-span-1 row-span-1 border border-line bg-paper" />
        <div className="col-span-2 row-span-1 border border-line bg-paper" />
        <div className="col-span-1 row-span-1 rounded-full border border-line-strong" />
      </div>
    </div>
  );
}

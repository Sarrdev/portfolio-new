import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-edit flex min-h-[70svh] flex-col items-start justify-center py-24">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">
        Cette page n&apos;existe pas.
      </h1>
      <p className="mt-6 max-w-md text-ink-soft">
        Le projet ou la page que vous cherchez a peut-être été déplacé ou n&apos;a jamais existé.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 border border-line px-5 py-3 text-sm transition-colors hover:border-ink"
      >
        ← Retour à l&apos;accueil
      </Link>
    </div>
  );
}

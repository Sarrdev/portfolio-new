import Link from "next/link";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-edit flex flex-col gap-10 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl">
              {profile.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-ink-soft">
              {profile.role} — {profile.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Liens du pied de page">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-cursor="link"
                className="text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${profile.socials.email}`}
              data-cursor="link"
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              E-mail
            </a>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-faint sm:flex-row sm:items-center">
          <p>© {year} {profile.name}. Tous droits réservés.</p>
          <p className="font-mono uppercase tracking-wide">Conçu &amp; développé sur mesure</p>
        </div>
      </div>
    </footer>
  );
}

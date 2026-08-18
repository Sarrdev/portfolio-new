import { profile } from "@/data/profile";
import { Reveal } from "@/components/Reveal";

const links = [
  { label: "E-mail", value: (p: typeof profile) => p.socials.email, href: (p: typeof profile) => `mailto:${p.socials.email}` },
  { label: "LinkedIn", value: () => "Voir le profil", href: (p: typeof profile) => p.socials.linkedin },
  { label: "GitHub", value: () => "Voir les dépôts", href: (p: typeof profile) => p.socials.github },
  { label: "WhatsApp", value: (p: typeof profile) => p.socials.whatsapp, href: (p: typeof profile) => `https://wa.me/${p.socials.whatsapp.replace(/\D/g, "")}` },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="container-edit py-24 sm:py-36">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {profile.contact.eyebrow}
          </p>
          <h2 className="mt-6 max-w-3xl text-balance font-display text-4xl leading-[1.08] tracking-tight sm:text-6xl">
            {profile.contact.title}
            <br />
            <span className="text-ink-soft">{profile.contact.subtitle}</span>
          </h2>
          <p className="mt-8 max-w-md text-balance text-ink-soft">
            {profile.contact.description}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <ul className="mt-16 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-line pt-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href(profile)}
                  data-cursor="link"
                  target={link.label === "E-mail" ? undefined : "_blank"}
                  rel={link.label === "E-mail" ? undefined : "noopener noreferrer"}
                  className="group flex flex-col gap-2"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                    {link.label}
                  </span>
                  <span className="flex items-center gap-2 text-lg transition-colors group-hover:text-accent">
                    {link.value(profile)}
                    <span aria-hidden className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

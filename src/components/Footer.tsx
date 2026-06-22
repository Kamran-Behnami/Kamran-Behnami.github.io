import { site, socials } from "@/data/site";
import { socialIcons } from "./icons";

export default function Footer() {
  const activeSocials = socials.filter((s) => s.enabled);

  return (
    <footer className="border-t border-slate/10 py-10">
      <div className="container-px flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-semibold text-slate-light">{site.name}</p>
          <p className="text-sm text-slate-dark">
            Designing &amp; building for the web · {site.location}
          </p>
        </div>

        <div className="flex items-center gap-5">
          {activeSocials.map((s) => {
            const Icon = socialIcons[s.icon];
            return (
              <a
                key={s.name}
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={s.url.startsWith("http") ? "noreferrer" : undefined}
                aria-label={s.name}
                className="text-slate-dark transition-colors hover:text-accent-sky"
              >
                {Icon ? <Icon size={20} /> : null}
              </a>
            );
          })}
        </div>
      </div>

      <p className="container-px mt-6 text-center font-mono text-xs text-slate-dark">
        Built with Next.js, Tailwind CSS &amp; Framer Motion.
      </p>
    </footer>
  );
}

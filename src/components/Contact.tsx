import { FiMail } from "react-icons/fi";
import { site, socials } from "@/data/site";
import { socialIcons } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Contact() {
  const activeSocials = socials.filter((s) => s.enabled);

  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="container-px">
        <SectionHeading number="04" title="Let's Connect" />

        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-slate">
            I&apos;m always happy to talk{" "}
            <span className="text-accent-sky">design, front-end</span>, and side
            projects. Whether you have a role, a freelance project, or just want
            to say hi — my inbox is open.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-gradient px-7 py-3.5 text-sm font-semibold text-navy shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <FiMail size={18} /> Say hello
          </a>

          <p className="mt-4 font-mono text-sm text-slate-dark">{site.email}</p>

          <div className="mt-10 flex items-center justify-center gap-6">
            {activeSocials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel={s.url.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={s.name}
                  className="text-slate-dark transition-all hover:-translate-y-1 hover:text-accent-sky"
                >
                  {Icon ? <Icon size={26} /> : null}
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

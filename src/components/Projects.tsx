import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectGallery from "./ProjectGallery";

function isReal(url: string) {
  return url && url !== "#";
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 py-24">
      <div className="container-px">
        <SectionHeading
          number="03"
          title="Selected Work"
          subtitle="A few projects I've designed and built. More coming soon."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} index={i} as="article">
              <div className="surface group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-glow">
                {/* Thumbnail gallery / placeholder */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate/10 bg-navy-800">
                  <ProjectGallery images={p.images} title={p.title} />
                  {p.featured ? (
                    <span className="absolute left-3 top-3 chip">Featured</span>
                  ) : null}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold text-slate-light transition-colors group-hover:text-accent-sky">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-dark">
                    {p.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-navy-600/60 px-2 py-1 font-mono text-xs text-slate"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-4 border-t border-slate/10 pt-4">
                    <a
                      href={isReal(p.demo) ? p.demo : undefined}
                      aria-disabled={!isReal(p.demo)}
                      target={isReal(p.demo) ? "_blank" : undefined}
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm transition-colors ${
                        isReal(p.demo)
                          ? "text-slate hover:text-accent-sky"
                          : "cursor-not-allowed text-slate-dark/50"
                      }`}
                    >
                      <FiExternalLink size={16} /> Live
                    </a>
                    <a
                      href={isReal(p.code) ? p.code : undefined}
                      aria-disabled={!isReal(p.code)}
                      target={isReal(p.code) ? "_blank" : undefined}
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-sm transition-colors ${
                        isReal(p.code)
                          ? "text-slate hover:text-accent-sky"
                          : "cursor-not-allowed text-slate-dark/50"
                      }`}
                    >
                      <FiGithub size={16} /> Code
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

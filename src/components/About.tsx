import type { IconType } from "react-icons";
import { FiCheck } from "react-icons/fi";
import {
  HiOutlineCode,
  HiOutlineColorSwatch,
  HiOutlineCube,
  HiOutlineSparkles,
} from "react-icons/hi";
import { site, strengths } from "@/data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const strengthIcons: Record<string, IconType> = {
  ui: HiOutlineCode,
  design: HiOutlineColorSwatch,
  product: HiOutlineCube,
  motion: HiOutlineSparkles,
};

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="container-px">
        <SectionHeading number="01" title="About Me" />

        <div className="grid items-start gap-12 lg:grid-cols-5">
          {/* Bio + highlights */}
          <Reveal className="lg:col-span-3">
            <p className="text-lg leading-relaxed text-slate">{site.intro}</p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {site.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 text-sm text-slate"
                >
                  <FiCheck className="mt-0.5 shrink-0 text-accent-sky" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Identity card */}
          <Reveal index={1} className="lg:col-span-2">
            <div className="surface p-6 shadow-card">
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-accent-gradient text-2xl font-bold text-navy">
                  KB
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-light">
                    {site.name}
                  </p>
                  <p className="text-sm text-slate-dark">{site.location}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {site.roles.map((role) => (
                  <span key={role} className="chip">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* What I Bring */}
        <h3 className="mb-6 mt-16 text-center text-xl font-semibold text-slate-light">
          What I Bring
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => {
            const Icon = strengthIcons[s.icon] ?? HiOutlineSparkles;
            return (
              <Reveal key={s.title} index={i} as="article">
                <div className="surface group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-accent/10 text-accent-sky transition-colors group-hover:bg-accent/20">
                    <Icon size={22} />
                  </span>
                  <h4 className="mt-4 font-semibold text-slate-light">
                    {s.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-dark">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

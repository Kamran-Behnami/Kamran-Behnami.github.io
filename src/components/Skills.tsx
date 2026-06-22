import { skillGroups } from "@/data/site";
import { skillIcons } from "./icons";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="container-px">
        <SectionHeading
          number="02"
          title="Tech & Tools"
          subtitle="The stack I reach for to design and ship polished web products."
        />

        <div className="space-y-10">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} index={gi}>
              <h3 className="mb-5 text-center font-mono text-sm uppercase tracking-widest text-accent-sky">
                {group.label}
              </h3>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {group.items.map((item) => {
                  const entry = skillIcons[item.icon];
                  const Icon = entry?.Icon;
                  return (
                    <div
                      key={item.name}
                      className="surface group flex items-center gap-2.5 px-4 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
                    >
                      {Icon ? (
                        <Icon
                          size={20}
                          style={{ color: entry.color }}
                          className="transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : entry?.label ? (
                        <span
                          aria-hidden="true"
                          className="grid h-5 w-5 place-items-center rounded text-[10px] font-bold leading-none text-navy transition-transform duration-300 group-hover:scale-110"
                          style={{ backgroundColor: entry.color }}
                        >
                          {entry.label}
                        </span>
                      ) : null}
                      <span className="text-sm font-medium text-slate-light">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

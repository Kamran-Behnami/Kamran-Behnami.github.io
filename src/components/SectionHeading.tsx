import Reveal from "./Reveal";

type Props = {
  /** Two-digit ordinal shown before the title, e.g. "01". */
  number: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeading({ number, title, subtitle }: Props) {
  return (
    <Reveal className="mb-12 flex flex-col items-center text-center">
      <span className="font-mono text-sm tracking-widest text-accent-sky">
        {number}.
      </span>
      <h2 className="mt-2 text-3xl font-bold text-slate-light sm:text-4xl">
        {title}
      </h2>
      <span className="mt-4 h-1 w-16 rounded-full bg-accent-gradient" />
      {subtitle ? (
        <p className="mt-4 max-w-xl text-slate-dark">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowDown } from "react-icons/hi";
import { FiMapPin, FiDownload } from "react-icons/fi";
import { site, socials } from "@/data/site";
import { socialIcons } from "./icons";

/** Cycles through `site.typing`, typing and deleting each line. */
function useTypingText(lines: readonly string[]) {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = lines[lineIndex % lines.length];
    let delay = deleting ? 35 : 70;

    if (!deleting && text === current) {
      delay = 1600; // pause at full line
    } else if (deleting && text === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setLineIndex((i) => (i + 1) % lines.length);
      } else {
        setText((prev) =>
          deleting
            ? current.slice(0, prev.length - 1)
            : current.slice(0, prev.length + 1),
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, lineIndex, lines]);

  return text;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const typed = useTypingText(site.typing);
  const activeSocials = socials.filter((s) => s.enabled);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-16"
    >
      <div className="container-px flex flex-col items-start gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="order-2 max-w-2xl lg:order-1"
        >
          <motion.p
            variants={item}
            className="font-mono text-sm text-accent-sky sm:text-base"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 text-4xl font-bold leading-tight text-slate-light sm:text-6xl lg:text-7xl"
          >
            {site.name}.
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-2 text-2xl font-bold text-slate-dark sm:text-4xl lg:text-5xl"
          >
            I build things for the web.
          </motion.h2>

          {/* Typing line */}
          <motion.div
            variants={item}
            className="mt-6 flex min-h-[2rem] items-center font-mono text-lg text-accent sm:text-xl"
          >
            <span aria-live="polite">{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent-sky" />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
          >
            {site.intro}
          </motion.p>

          {/* Meta row */}
          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-dark"
          >
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="text-accent-sky" /> {site.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-dark sm:inline-block" />
            <span className="chip">{site.availability}</span>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a
              href={site.resume}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-accent-gradient px-6 py-3 text-sm font-semibold text-navy shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <FiDownload size={16} /> Download Resume
            </a>
            <a
              href={`mailto:${site.email}`}
              className="rounded-lg border border-accent/40 px-6 py-3 text-sm font-semibold text-accent-sky transition-all hover:bg-accent/10"
            >
              Get in touch
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="mt-8 flex items-center gap-5">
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
                  {Icon ? <Icon size={22} /> : null}
                </a>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 mx-auto shrink-0 self-center lg:order-2 lg:mx-0 lg:self-start"
        >
          <div
            aria-hidden
            className="absolute -inset-3 rounded-full bg-accent-gradient opacity-25 blur-2xl"
          />
          <Image
            src="/profile.jpg"
            alt={`${site.name} — portrait`}
            width={320}
            height={320}
            priority
            className="relative h-44 w-44 rounded-full border-2 border-accent/40 object-cover shadow-glow sm:h-56 sm:w-56 lg:h-72 lg:w-72"
          />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-dark transition-colors hover:text-accent-sky"
      >
        <HiArrowDown className="animate-float" size={24} />
      </a>
    </section>
  );
}

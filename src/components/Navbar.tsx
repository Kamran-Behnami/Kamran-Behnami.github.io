"use client";

import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { site } from "@/data/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate/10 bg-navy/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between">
        <a
          href="#top"
          className="group flex items-center gap-2 font-semibold text-slate-light"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/40 bg-navy-700 font-mono text-accent-sky transition-colors group-hover:border-accent-sky">
            K
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-center gap-1.5 text-sm text-slate transition-colors hover:text-accent-sky"
              >
                <span className="font-mono text-xs text-accent">
                  0{i + 1}.
                </span>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${site.email}`}
              className="rounded-lg border border-accent/40 px-4 py-2 text-sm font-medium text-accent-sky transition-all hover:bg-accent/10 hover:shadow-glow"
            >
              Say hi
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-slate-light transition-colors hover:text-accent-sky md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`origin-top overflow-hidden border-b border-slate/10 bg-navy/95 backdrop-blur-md transition-all duration-300 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="container-px flex flex-col gap-1 py-4">
            {links.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2 py-3 text-slate transition-colors hover:bg-navy-700 hover:text-accent-sky"
                >
                  <span className="font-mono text-xs text-accent">0{i + 1}.</span>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="block rounded-lg border border-accent/40 px-4 py-3 text-center text-sm font-medium text-accent-sky"
              >
                Say hi
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}

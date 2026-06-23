"use client";

import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiFolder } from "react-icons/fi";

/**
 * Project card thumbnail. Cross-fades through a project's images with
 * hover-revealed arrows and dot indicators. Falls back to a folder
 * placeholder when a project has no images yet.
 */
export default function ProjectGallery({
  images,
  title,
}: {
  images: readonly string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  if (count === 0) {
    return (
      <div className="grid h-full w-full place-items-center bg-grid-faint bg-[size:24px_24px]">
        <FiFolder
          className="text-accent/40 transition-colors group-hover:text-accent-sky/60"
          size={44}
        />
      </div>
    );
  }

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <>
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${title} preview ${i + 1}`}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {count > 1 ? (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(-1)}
            className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-navy/70 text-slate-light opacity-0 backdrop-blur transition-opacity hover:bg-navy focus-visible:opacity-100 group-hover:opacity-100"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(1)}
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-navy/70 text-slate-light opacity-0 backdrop-blur transition-opacity hover:bg-navy focus-visible:opacity-100 group-hover:opacity-100"
          >
            <FiChevronRight size={18} />
          </button>

          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-4 bg-accent-sky"
                    : "w-1.5 bg-slate-light/50 hover:bg-slate-light"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}

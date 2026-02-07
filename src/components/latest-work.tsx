"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { model, type ModelCategory } from "@/lib/modelData";

const categoryLabels: Record<ModelCategory, string> = {
  editorial: "Editorial",
  runway: "Runway",
  commercial: "Commercial",
  beauty: "Beauty",
  lifestyle: "Lifestyle",
};

export function LatestWork() {
  const project = model.latestProject;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMedia = project.media[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((Math.max(0, index) + project.media.length) % project.media.length);
    },
    [project.media.length],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  return (
    <section
      id="latest-work"
      className="border-t border-white/10 py-16 sm:py-20 lg:py-24"
      aria-label="Latest work"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14 xl:gap-20">
          {/* Text block */}
          <div className="flex flex-col justify-center space-y-6">
            <p className="eyebrow text-muted">Latest work</p>
            <h2 className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-[2rem]">
              {project.title}
            </h2>
            {(project.client || project.date) && (
              <p className="text-sm text-muted">
                {[project.client, project.date].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="max-w-lg text-sm leading-relaxed text-white/80">
              {project.description}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs uppercase tracking-wider text-white/70">
                {categoryLabels[project.category]}
              </span>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:border-white/20"
              >
                View full portfolio
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          {/* Media block — interactive gallery */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-black/60 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
              <div className="relative aspect-[4/5] w-full sm:aspect-[3/4]">
                <AnimatePresence mode="wait" initial={false}>
                  {activeMedia.type === "image" ? (
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeMedia.src}
                        alt={activeMedia.alt ?? project.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        priority={activeIndex === 0}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={activeIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <video
                        src={activeMedia.src}
                        className="h-full w-full object-cover"
                        controls
                        playsInline
                        muted
                        loop
                        poster={activeMedia.alt}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Prev/Next controls */}
                {project.media.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/90 backdrop-blur-sm transition hover:bg-black/70 hover:text-white"
                      aria-label="Previous image"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/90 backdrop-blur-sm transition hover:bg-black/70 hover:text-white"
                      aria-label="Next image"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Dot indicators */}
              {project.media.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2">
                  {project.media.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === activeIndex
                          ? "w-6 bg-white"
                          : "w-2 bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Go to image ${i + 1}`}
                      aria-current={i === activeIndex ? "true" : undefined}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Thumbnail strip (optional — keeps media interactive) */}
            {project.media.length > 1 && project.media.every((m) => m.type === "image") && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {project.media.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border transition ${
                      i === activeIndex
                        ? "border-white/40 ring-1 ring-white/20"
                        : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt ?? ""}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

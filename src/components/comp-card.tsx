"use client";

import Image from "next/image";
import { model } from "@/lib/modelData";

export function CompCard() {
  const { previewImage, downloadUrl, downloadFilename } = model.compCard;

  return (
    <section
      id="comp-card"
      className="border-t border-white/10 py-16 sm:py-20"
      aria-label="Comp card"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-center sm:gap-12">
          {/* Preview image — small comp card thumbnail */}
          <div className="relative shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div className="relative h-[280px] w-[200px] sm:h-[320px] sm:w-[228px]">
              <Image
                src={previewImage.src}
                alt={previewImage.alt}
                fill
                className="object-cover"
                sizes="(min-width: 640px) 228px, 200px"
                priority={false}
              />
            </div>
          </div>

          {/* Label + download button */}
          <div className="flex flex-col items-center gap-4 text-center sm:items-start sm:text-left">
            <p className="eyebrow text-muted">Comp card</p>
            <p className="max-w-sm text-sm text-white/70">
              Download the composite card for castings and bookings.
            </p>
            <a
              href={downloadUrl}
              download={downloadFilename ?? true}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:border-white/20"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Download comp card
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

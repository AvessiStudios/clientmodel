"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { model } from "@/lib/modelData";

const heroText = model.name.split(" ");

export function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-6rem)] overflow-hidden pt-24 sm:pt-20 xs:pt-16">
      {/* Hero image with responsive edge fades */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 translate-x-[10%] sm:translate-x-[10%] xs:translate-x-0">
          <Image
            src="/images/TestnoBg4.png"
            alt={model.name}
            fill
            priority
            className="object-cover object-[50%_30%]"
          />
        </div>

        {/* Fade overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              linear-gradient(to left, rgba(0,0,0,0.0) 50%, rgba(0,0,0,0.15) 100%),
              linear-gradient(to top, rgba(0,0,0,0.0) 60%, rgba(0,0,0,0.1) 100%)
            `,
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-6 sm:px-4 xs:px-3">
        <div className="max-w-xl space-y-8">
         
          

          {/* Hero title */}
          <h1 className="font-display text-[clamp(3rem,7vw,5rem)] leading-[0.95] tracking-tight text-white">
            {heroText.map((segment, index) => (
              <motion.span
                key={index}
                className="block"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {segment}
              </motion.span>
            ))}
          </h1>

          {/* Tagline */}
          <p className="max-w-md text-sm leading-relaxed text-white/70">
             Melbourne based model available for editorial, runway and commercial work. Specialising in fashion, lifestyle and creative collaborations.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/booking"
              className="rounded-full bg-white px-6 py-2.5 text-xs font-medium tracking-wide text-black transition hover:bg-zinc-200"
            >
              Book Me
            </Link>

            <Link
              href="/portfolio"
              className="rounded-full border border-white/30 px-6 py-2.5 text-xs font-medium text-white/80 transition hover:bg-white/10"
            >
              Portfolio
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 pt-10 text-xs text-white/70">
            <div>
              <p className="uppercase tracking-widest">Location</p>
              <p className="mt-1 text-white">{model.stats.location}</p>
            </div>

            <div>
              <p className="uppercase tracking-widest">Height</p>
              <p className="mt-1 text-white">{model.stats.height}</p>
            </div>

            <div>
              <p className="uppercase tracking-widest">Skin Tone</p>
              <p className="mt-1 text-white">Olive</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

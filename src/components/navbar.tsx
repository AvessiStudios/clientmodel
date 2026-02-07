"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/stats", label: "Stats" },
  { href: "/booking", label: "Booking" },
];

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  // Keep navbar visible at top, slightly strengthen as user scrolls
  const backdropOpacity = useTransform(scrollY, [0, 80], [0.9, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      style={{
        // Let the page's top spotlight show through; navbar just adds a subtle dark blur
        backgroundColor: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(22px)",
        borderBottomColor: `rgba(255,255,255,${borderOpacity.get() * 0.06})`,
        opacity: backdropOpacity,
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
    >
      <div className="pointer-events-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-24">
        <Link href="/" className="group inline-flex items-center gap-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_0%,#9b8cff,transparent_55%),radial-gradient(circle_at_80%_120%,#00ffd1,transparent_55%)]">
            <span className="absolute inset-[1px] rounded-full bg-black/70" />
            <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-[#e4ddff] to-[#9b8cff] shadow-[0_0_22px_rgba(155,140,255,0.85)]" />
          </div>
          <div className="leading-tight">
            <span className="font-medium tracking-[0.24em] text-[0.64rem] uppercase text-muted">
              Model
            </span>
            <p className="font-display text-sm tracking-wide text-foreground">
              Hajara Eliyas
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 rounded-full border border-white/5 bg-black/40 px-4 py-1.5 text-xs sm:flex sm:text-[0.78rem]">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3 py-1 transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/5"
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
          <span className="mx-2 h-4 w-px bg-white/10" />
          <Link
            href="/booking"
            className="relative rounded-full bg-white text-black px-3 py-1 font-medium tracking-wide hover:bg-zinc-200 transition-colors"
          >
            Book
          </Link>
        </nav>

        <Link
          href="/booking"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[0.75rem] font-medium text-foreground shadow-[0_12px_40px_rgba(0,0,0,0.8)] backdrop-blur md:hidden"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ffd1] shadow-[0_0_12px_rgba(0,255,209,0.8)]" />
          Book
        </Link>
      </div>
    </motion.header>
  );
}


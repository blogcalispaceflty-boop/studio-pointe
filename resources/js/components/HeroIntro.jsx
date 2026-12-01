import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  MapPin,
  Wifi,
  Car,
  CigaretteOff,
  Sparkles,
  Footprints,
  ShieldCheck,
} from "lucide-react";

import interiorImage from "../../images/8.webp";

const EASE = [0.22, 1, 0.36, 1];

export default function HeroIntro() {
  const reducedMotion = useReducedMotion();

  const reveal = {
    initial: reducedMotion ? false : { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.8, ease: EASE },
  };

  return (
    <section className="overflow-hidden bg-[#FAF8F4] py-20 text-[#333D32] md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 xl:px-20">
        
        {/* EDITORIAL INTRODUCTION */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT LABEL */}
          <motion.div {...reveal} className="lg:col-span-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-sunrise-accent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sunrise-accent">
                01 / Community Overview
              </p>
            </div>

            <div className="mt-7 hidden lg:block">
              <p className="max-w-[260px] text-sm leading-7 text-sunrise-text">
                Nestled along leafy Wilton Place in the legendary Hollywood Studio District of Los Angeles, California.
              </p>

              {/* QUICK HIGHLIGHT PILLS */}
              <div className="mt-6 flex flex-col gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full border border-sunrise-border bg-white px-3.5 py-1.5 text-xs text-sunrise-heading shadow-xs">
                  <Footprints size={14} className="text-sunrise-accent" />
                  <span>Walk Score 92 · Walker's Paradise</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-sunrise-border bg-white px-3.5 py-1.5 text-xs text-sunrise-heading shadow-xs">
                  <ShieldCheck size={14} className="text-sunrise-accent" />
                  <span>Controlled Access · Peaceful Enclave</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div {...reveal} className="lg:col-span-8">
            <h2 className="max-w-4xl font-display text-[clamp(2.5rem,5.2vw,5.5rem)] leading-[1.05] tracking-[-0.04em] text-sunrise-heading">
              A serene oasis in the pulse of
              <span className="mt-2 block font-normal italic text-sunrise-accent">
                Los Angeles, California.
              </span>
            </h2>

            <div className="mt-9 flex flex-col gap-8 border-t border-sunrise-border pt-8 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl space-y-4 text-sm leading-7 text-sunrise-text md:text-base md:leading-8">
                <p>
                  Welcome to <strong>Studio Pointe Apartments</strong>, an inviting multi-family residential enclave centrally positioned at <strong>915 N Wilton Place</strong> in Los Angeles, CA. Blending classic mid-century Hollywood architectural charm with contemporary conveniences, our community provides an idyllic retreat just blocks from historic studios and iconic city landmarks.
                </p>
                <p>
                  Residents enjoy modern everyday essentials including convenient <strong>on-site parking</strong>, dedicated <strong>smoke-free living options</strong> for clean, healthy comfort, and ultra-reliable <strong>high-speed internet access</strong> tailored for remote creators, professionals, and entertainment enthusiasts alike.
                </p>
              </div>

              <Link
                to="/about"
                className="group inline-flex shrink-0 items-center gap-3.5 self-start rounded-full bg-sunrise-button px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-sunrise-surface transition-all duration-300 hover:bg-sunrise-hover hover:shadow-md"
              >
                <span>Discover Community</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {/* THREE CORE COMMUNITY PILLARS */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="group rounded-2xl border border-sunrise-border bg-white p-5 transition-colors duration-300 hover:border-sunrise-accent hover:shadow-sunrise">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sunrise-light text-sunrise-heading transition-colors group-hover:bg-sunrise-accent group-hover:text-white">
                  <CigaretteOff size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-semibold text-sunrise-heading">
                  Smoke-Free Options
                </h3>
                <p className="mt-1 text-xs leading-5 text-sunrise-text">
                  Designated smoke-free residences promoting a fresh, clean, and tranquil living atmosphere.
                </p>
              </div>

              <div className="group rounded-2xl border border-sunrise-border bg-white p-5 transition-colors duration-300 hover:border-sunrise-accent hover:shadow-sunrise">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sunrise-light text-sunrise-heading transition-colors group-hover:bg-sunrise-accent group-hover:text-white">
                  <Wifi size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-semibold text-sunrise-heading">
                  High-Speed Internet
                </h3>
                <p className="mt-1 text-xs leading-5 text-sunrise-text">
                  Gigabit-ready broadband connectivity for seamless streaming, work-from-home, and gaming.
                </p>
              </div>

              <div className="group rounded-2xl border border-sunrise-border bg-white p-5 transition-colors duration-300 hover:border-sunrise-accent hover:shadow-sunrise">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sunrise-light text-sunrise-heading transition-colors group-hover:bg-sunrise-accent group-hover:text-white">
                  <Car size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-3.5 font-display text-lg font-semibold text-sunrise-heading">
                  On-Site Parking
                </h3>
                <p className="mt-1 text-xs leading-5 text-sunrise-text">
                  Dedicated on-site resident parking providing peace of mind in a vibrant Hollywood neighborhood.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* IMAGE REVEAL */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { clipPath: "inset(10% 6% 10% 6%)", opacity: 0.7 }
          }
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative mt-16 overflow-hidden rounded-3xl bg-sunrise-border md:mt-24"
        >
          <motion.img
            src={interiorImage}
            alt="Studio Pointe Apartments Community in Los Angeles, CA"
            loading="lazy"
            initial={reducedMotion ? false : { scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="h-[380px] w-full object-cover sm:h-[480px] md:h-[580px] lg:h-[650px]"
          />

          {/* IMAGE OVERLAY */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

          {/* IMAGE CORNER LABEL */}
          <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white md:bottom-10 md:left-10">
            <span className="h-px w-8 bg-white/70" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
              Studio Pointe Residences · Hollywood Studio District
            </span>
          </div>

          {/* DECORATIVE BADGE */}
          <div className="absolute right-6 top-6 hidden items-center gap-2 rounded-full border border-white/40 bg-black/30 px-4 py-2 text-xs font-medium text-white backdrop-blur-md sm:flex">
            <Sparkles size={14} className="text-sunrise-accent" />
            <span>915 N Wilton Pl, Los Angeles, CA 90038</span>
          </div>
        </motion.div>

        {/* BOTTOM CAPTION */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-b border-sunrise-border pb-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <MapPin size={16} strokeWidth={1.8} className="shrink-0 text-sunrise-accent" />
            <span className="text-xs font-medium uppercase tracking-[0.1em] text-sunrise-heading">
              915 N Wilton Place, Los Angeles, CA 90038
            </span>
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sunrise-text">
            Studio Pointe Apartments — Hollywood Living Reimagined
          </span>
        </div>
      </div>
    </section>
  );
}

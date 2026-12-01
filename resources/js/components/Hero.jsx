import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  MapPin,
  Phone,
  BedDouble,
  Bath,
  Square,
  CalendarDays,
  Pause,
  Play,
} from "lucide-react";

// PROPERTY IMAGES
import hero from "../../images/studio-pointe-exterior.webp";
import heroWide from "../../images/studio-pointe-exterior-desktop.webp";
import heroPanorama from "../../images/studio-pointe-exterior-panorama.webp";
import hero1 from "../../images/1BR New Pictures/5.webp";
import hero2 from "../../images/1BR Unit/13.webp";

import cloud from "../../images/studio-pointe-cloud.webp";
import birds from "../../images/studio-pointe-birds.gif";
import birdsStill from "../../images/studio-pointe-birds-still.webp";

import "../../css/hero.css";

const EASE = [0.22, 1, 0.36, 1];

/* Soft spring used to smooth every scroll-linked value */
const SMOOTH_SPRING = {
  stiffness: 100,
  damping: 30,
  mass: 0.4,
  restDelta: 0.0005,
};

/* Page-load entrance for the hero text */
const heroStagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.10, delayChildren: 0.08 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.78, ease: EASE },
  },
};

const ADDRESS = "915 N Wilton Pl, Los Angeles, CA 90038";
const PHONE = "+13234673800";

const FLOOR_PLANS = [
  {
    id: "01",
    name: "Studio",
    beds: "Studio",
    baths: 1,
    sqft: 550,
  },
  {
    id: "02",
    name: "One Bedroom",
    beds: "1 Bed",
    baths: 1,
    sqft: 850,
  },
];

/* ============================================
   ARCHITECTURAL SVG PATTERN
============================================ */

function ArchitecturalPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 280"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <path
          key={index}
          d={`M${index * 22} 0 V280`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}

      <path
        d="M0 30 H240 M0 250 H240"
        stroke="currentColor"
        strokeWidth="1"
      />

      <path
        d="M20 280 V100 Q20 20 100 20 H240"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/* ============================================
   DECORATIVE CURVED LINES
============================================ */

function CurvedLines({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 9 }).map((_, index) => (
        <path
          key={index}
          d={`
            M ${index * 22} 400
            V 190
            C ${index * 22} 70,
              ${130 + index * 22} 30,
              400 30
          `}
          stroke="currentColor"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

/* ============================================
   HERO BUTTONS
============================================ */

function HeroButtons() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Link
        to="/contact"
        className="
          group relative inline-flex min-h-[52px]
          items-center justify-center gap-4
          overflow-hidden rounded-[4px]
          bg-[#505728] px-6
          text-[13px] font-medium text-white
          transition-colors duration-500
          hover:bg-[#363D1D] sm:px-7
        "
      >
        <CalendarDays size={18} strokeWidth={1.5} />

        <span>Schedule a Tour</span>

        <ArrowUpRight
          size={17}
          strokeWidth={1.5}
          className="
            transition-transform duration-300
            group-hover:-translate-y-1
            group-hover:translate-x-1
          "
        />
      </Link>

      <Link
        to="/gallery"
        className="
          group inline-flex min-h-[48px]
          items-center gap-3
          border-b border-[#505728]/30
          text-[13px] font-medium text-[#505728]
          transition-colors duration-300
          hover:border-[#505728]
        "
      >
        Explore Gallery

        <ArrowRight
          size={16}
          strokeWidth={1.5}
          className="
            transition-transform duration-300
            group-hover:translate-x-1
          "
        />
      </Link>
    </div>
  );
}

/* ============================================
   FLOOR PLAN CARD
============================================ */

function FloorPlanCard({ plan }) {
  return (
    <div
      className="
        group relative flex h-full flex-col
        justify-between overflow-hidden
        border border-[#DADBCD]
        bg-[#F9F7F2] p-5
        transition-all duration-500
        hover:-translate-y-1.5
        hover:border-[#777C4C]
        hover:bg-white
        hover:shadow-[0_18px_40px_rgba(41,45,27,0.10)]
        sm:p-6
      "
    >
      <ArchitecturalPattern
        className="
          pointer-events-none absolute
          -bottom-12 -right-10 w-32
          text-[#777C4C]/15
          transition-transform duration-700
          group-hover:-translate-x-3
        "
      />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span
            className="
              text-[10px] font-semibold
              uppercase tracking-[0.2em]
              text-[#777C4C]
            "
          >
            Residence {plan.id}
          </span>

          <ArrowUpRight
            size={18}
            strokeWidth={1.4}
            className="
              text-[#505728]
              transition-transform duration-300
              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
          />
        </div>

        <h3
          className="
            mt-4 font-display text-2xl
            tracking-[-0.035em] text-[#292D1B]
            sm:text-3xl
          "
        >
          {plan.name}
        </h3>

        <div
          className="
            mt-4 flex flex-wrap items-center
            gap-x-4 gap-y-3 text-[#62654F]
          "
        >
          <span className="flex items-center gap-2 text-xs">
            <BedDouble
              size={17}
              strokeWidth={1.5}
              className="text-[#777C4C]"
            />
            {plan.beds}
          </span>

          <span className="flex items-center gap-2 text-xs">
            <Bath
              size={17}
              strokeWidth={1.5}
              className="text-[#777C4C]"
            />
            {plan.baths} Bath
          </span>
        </div>
      </div>

      <div
        className="
          relative mt-5 flex items-center
          gap-2 border-t border-[#DADBCD] pt-4
        "
      >
        <Square
          size={14}
          strokeWidth={1.5}
          className="text-[#777C4C]"
        />

        <span className="font-display text-2xl text-[#292D1B]">
          {plan.sqft}
        </span>

        <span className="text-[11px] text-[#777C4C]">
          sq ft
        </span>
      </div>
    </div>
  );
}

/* ============================================
   CONTACT INFORMATION
============================================ */

function ContactInformation() {
  return (
    <div
      className="
        flex flex-wrap items-center
        gap-x-6 gap-y-3
        border-t border-[#DADBCD] pt-5
      "
    >
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          ADDRESS
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="
          flex items-center gap-2
          text-[11px] text-[#62654F]
          transition-colors hover:text-[#292D1B]
        "
      >
        <MapPin
          size={16}
          strokeWidth={1.5}
          className="shrink-0 text-[#777C4C]"
        />

        {ADDRESS}
      </a>

      <a
        href={`tel:${PHONE}`}
        className="
          flex items-center gap-2
          text-[11px] text-[#62654F]
          transition-colors hover:text-[#292D1B]
        "
      >
        <Phone
          size={15}
          strokeWidth={1.5}
          className="text-[#777C4C]"
        />

        (323) 467-3800
      </a>
    </div>
  );
}

/* ============================================
   MAIN HERO COMPONENT
============================================ */

export default function Hero() {
  const experienceRef = useRef(null);
  const [skyPaused, setSkyPaused] = useState(false);

  const reducedMotion = useReducedMotion();

  /* EXPERIENCE SECTION SCROLL ANIMATION */

  const { scrollYProgress: experienceScroll } = useScroll({
    target: experienceRef,
    offset: ["start end", "end start"],
  });

  const experienceProgress = useSpring(experienceScroll, SMOOTH_SPRING);

  const imageOneY = useTransform(
    experienceProgress,
    [0, 1],
    [45, -45]
  );

  const imageTwoY = useTransform(
    experienceProgress,
    [0, 1],
    [90, -60]
  );

  const backgroundTextX = useTransform(
    experienceProgress,
    [0, 1],
    ["5%", "-14%"]
  );

  /* REUSABLE REVEAL ANIMATION */

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 45 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reducedMotion ? 0 : 1,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  const scrollToExperience = () => {
    experienceRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* ============================================
          HERO SECTION
      ============================================ */}

      <section aria-labelledby="studio-pointe-hero-title" className="studio-hero relative isolate overflow-hidden text-[#242c25]">
        <motion.div
          variants={heroStagger}
          initial={reducedMotion ? false : "hidden"}
          animate="show"
          className="studio-hero-copy"
        >
          <motion.p variants={heroItem} className="studio-hero-eyebrow mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#42503f] lg:gap-3 lg:tracking-[0.22em] lg:text-[#fff2dc] xl:mb-5">
            <span aria-hidden="true" className="h-px w-5 shrink-0 bg-[#586a54] lg:w-9 lg:bg-[#f7d59c]" />
            Studio Pointe Apartments · Hollywood
          </motion.p>

          <motion.h1
            id="studio-pointe-hero-title"
            variants={heroItem}
            className="studio-hero-title font-display leading-[0.88] font-medium tracking-[-0.055em]"
          >
            Find your
            <span className="mt-1 block italic text-[#475638] lg:text-[#fff0cc]">kind of home.</span>
          </motion.h1>

          <motion.p variants={heroItem} className="studio-hero-description mt-3.5 max-w-[34ch] text-sm leading-relaxed text-[#304038] lg:text-[#fffdf2] xl:mt-5 xl:text-base">
            Studio and one-bedroom apartments in the heart of historic Hollywood.
          </motion.p>

          <motion.div variants={heroItem} className="studio-hero-actions mt-4 flex flex-wrap items-center gap-2 lg:gap-3 xl:mt-6">
            <Link
              to="/contact"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#323e2a] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#24301e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#323e2a] lg:bg-[#fff5df] lg:text-[#233127] lg:hover:bg-white lg:focus-visible:outline-white xl:min-h-12 xl:gap-3 xl:px-5 xl:text-sm"
            >
              Schedule a Tour
              <ArrowUpRight aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/gallery"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#384836]/40 bg-[#f9f7ed]/65 px-3 text-xs font-semibold text-[#263526] transition-colors hover:bg-[#f9f7ed] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#323e2a] lg:border-white/65 lg:bg-[#173651]/45 lg:text-white lg:hover:bg-[#173651]/85 lg:focus-visible:outline-white xl:min-h-12 xl:gap-3 xl:px-5 xl:text-sm"
            >
              Explore Gallery
              <ArrowRight aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        <div className="studio-hero-scene">
          <picture className="studio-hero-photo">
            <source
              media="(min-width: 64rem) and (max-height: calc(100vw / 3 + 84px))"
              srcSet={heroPanorama}
              width={2172}
              height={518}
            />
            <source
              media="(min-width: 64rem), (min-width: 40rem) and (min-aspect-ratio: 4/3), (min-width: 34rem) and (max-height: 32rem) and (min-aspect-ratio: 4/3)"
              srcSet={heroWide}
              width={2172}
              height={724}
            />
            <img
              src={hero}
              alt="Street-level view of the Studio Pointe Apartments exterior and its palm trees"
              width={1114}
              height={828}
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="studio-hero-exterior pointer-events-none"
            />
          </picture>

          <div
            id="studio-pointe-sky"
            aria-hidden="true"
            data-paused={skyPaused}
            className="studio-hero-sky pointer-events-none absolute"
          >
            <img src={cloud} alt="" draggable={false} className="studio-hero-cloud studio-hero-cloud-high" />
            <img src={cloud} alt="" draggable={false} className="studio-hero-cloud studio-hero-cloud-low" />
            <picture className="studio-hero-flock">
              <source media="(prefers-reduced-motion: reduce)" srcSet={birdsStill} />
              <img
                src={skyPaused ? birdsStill : birds}
                alt=""
                width={228}
                height={105}
                draggable={false}
                className="h-auto w-full"
              />
            </picture>
          </div>

          <div className="studio-hero-controls absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 text-white">
            <button
              type="button"
              onClick={scrollToExperience}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/35 bg-[#1e2420]/80 text-xs font-semibold backdrop-blur-sm transition-colors hover:bg-[#1e2420] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:px-4"
            >
              <ArrowDown aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
              <span className="sr-only lg:not-sr-only">Discover Studio Pointe</span>
            </button>

            {!reducedMotion && (
              <button
                type="button"
                aria-label={skyPaused ? "Play sky animation" : "Pause sky animation"}
                aria-controls="studio-pointe-sky"
                onClick={() => setSkyPaused((paused) => !paused)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-[#1e2420]/80 backdrop-blur-sm transition-colors hover:bg-[#1e2420] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:hidden"
              >
                {skyPaused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F9F7F2] text-[#292D1B]">
        <div className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12">
          {/* ============================================
              BOTTOM PROPERTY INFORMATION STRIP
          ============================================ */}

          <div
            className="
              grid grid-cols-2 gap-y-6
              border-y border-[#DADBCD] py-6
              lg:grid-cols-[1fr_1fr_0.7fr]
            "
          >
            {FLOOR_PLANS.map((plan, index) => (
              <motion.div
                key={plan.id}
                {...reveal(index * 0.15)}
                className={`
                  ${index === 0 ? "pr-4" : "pl-5"}
                  lg:border-r lg:border-[#DADBCD]
                  ${index === 1 ? "lg:pl-10" : ""}
                `}
              >
                <p
                  className="
                    text-[9px] font-semibold uppercase
                    tracking-[0.18em] text-[#777C4C]
                  "
                >
                  {plan.id} / Residences
                </p>

                <h3
                  className="
                    mt-2 font-display text-xl
                    tracking-[-0.035em]
                    text-[#292D1B] sm:text-3xl
                  "
                >
                  {plan.name}
                </h3>

                <div
                  className="
                    mt-2 flex flex-wrap items-center
                    gap-x-3 gap-y-2 text-[11px]
                    text-[#62654F]
                  "
                >
                  <span>{plan.sqft} sq ft</span>

                  <span className="h-1 w-1 rounded-full bg-[#777C4C]" />

                  <span>{plan.baths} Bathroom</span>
                </div>
              </motion.div>
            ))}

            {/* Scroll indicator */}

            <motion.button
              {...reveal(0.3)}
              type="button"
              onClick={scrollToExperience}
              className="
                group col-span-2 flex items-center
                gap-4 border-t border-[#DADBCD]
                pt-5 text-left
                lg:col-span-1 lg:justify-end
                lg:border-0 lg:pt-0
              "
            >
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-full border border-[#777C4C]
                  text-[#505728]
                  transition-all duration-500
                  group-hover:bg-[#505728]
                  group-hover:text-white
                "
              >
                <motion.div
                  animate={
                    reducedMotion
                      ? undefined
                      : { y: [0, 4, 0] }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown size={20} strokeWidth={1.4} />
                </motion.div>
              </div>

              <div>
                <p
                  className="
                    text-[9px] uppercase
                    tracking-[0.18em] text-[#777C4C]
                  "
                >
                  Discover
                </p>

                <p className="mt-1 text-xs text-[#505728]">
                  Life at Studio Pointe
                </p>
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* ============================================
          SECOND SECTION — STUDIO POINTE EXPERIENCE
      ============================================ */}

      <section
        id="studio-pointe-experience"
        ref={experienceRef}
        className="
          relative isolate scroll-mt-24
          overflow-hidden bg-[#F0EFE6]
          py-20 text-[#292D1B]
          sm:py-24 lg:py-32
        "
      >
        {/* Large background typography */}

        <motion.div
          aria-hidden="true"
          style={
            reducedMotion
              ? undefined
              : { x: backgroundTextX }
          }
          className="
            pointer-events-none absolute
            -bottom-8 left-0 -z-10
            select-none whitespace-nowrap
            font-display
            text-[clamp(6rem,17vw,18rem)]
            leading-none tracking-[-0.07em]
            text-[#505728]/[0.045]
          "
        >
          Studio Pointe
        </motion.div>

        {/* Large decorative SVG */}

        <CurvedLines
          className="
            pointer-events-none absolute
            -right-28 -top-28 -z-10
            w-[420px] text-[#777C4C]/20
          "
        />

        <div
          className="
            relative mx-auto grid max-w-7xl
            items-center gap-14
            px-5 sm:px-8
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-16 lg:px-10
            xl:gap-24 xl:px-12
          "
        >
          {/* ============================================
              LEFT — LAYERED IMAGES
          ============================================ */}

          <motion.div
            {...reveal()}
            className="
              relative min-w-0
              pb-20 pr-4 sm:pb-28
              lg:order-1
            "
          >
            {/* Back architectural shape */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-10 left-5
                right-0 top-5
                rounded-tl-[75px]
                border border-[#777C4C]/40
                sm:rounded-tl-[100px]
              "
            />

            {/* Background olive block */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-8 left-0
                h-[45%] w-[55%]
                rounded-br-[65px]
                bg-[#DADBCD]
              "
            />

            {/* Main interior image */}

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { y: imageOneY }
              }
              className="
                relative mr-8 overflow-hidden
                rounded-tl-[65px]
                bg-[#DADBCD]
                sm:mr-14 sm:rounded-tl-[100px]
              "
            >
              <motion.img
                src={hero1}
                alt="Studio Pointe one-bedroom apartment interior"
                loading="lazy"
                initial={reducedMotion ? false : { scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.6, ease: EASE }}
                className="
                  aspect-[4/3] w-full
                  object-cover
                "
              />

              <div
                className="
                  absolute bottom-0 left-0
                  bg-[#F9F7F2] px-4 py-3
                "
              >
                <span
                  className="
                    text-[9px] font-medium uppercase
                    tracking-[0.17em] text-[#505728]
                  "
                >
                  01 / Thoughtful Spaces
                </span>
              </div>
            </motion.div>

            {/* Secondary overlapping image */}

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { y: imageTwoY }
              }
              className="
                absolute bottom-0 right-0 z-10
                w-[58%] overflow-hidden
                rounded-br-[45px]
                border-[6px] border-[#F0EFE6]
                bg-[#DADBCD]
                shadow-[0_15px_45px_rgba(41,45,27,0.12)]
                sm:border-[9px]
                sm:rounded-br-[65px]
              "
            >
              <motion.img
                src={hero2}
                alt="Studio Pointe apartment living space"
                loading="lazy"
                initial={reducedMotion ? false : { scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.6, delay: 0.15, ease: EASE }}
                className="
                  aspect-[4/3] w-full
                  object-cover
                "
              />

              <div
                className="
                  absolute bottom-0 left-0
                  right-0 bg-[#505728]/95
                  px-3 py-3 text-white
                "
              >
                <span
                  className="
                    text-[8px] uppercase
                    tracking-[0.14em] sm:text-[9px]
                  "
                >
                  02 / Everyday Comfort
                </span>
              </div>
            </motion.div>

            {/* Bottom decorative pattern */}

            <ArchitecturalPattern
              className="
                pointer-events-none absolute
                bottom-0 left-1 w-24
                text-[#777C4C]/50 sm:w-32
              "
            />
          </motion.div>

          {/* ============================================
              RIGHT — EXPERIENCE CONTENT
          ============================================ */}

          <div className="relative lg:order-2">
            <motion.div {...reveal()} className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#777C4C]" />

              <span
                className="
                  text-[10px] font-semibold uppercase
                  tracking-[0.2em] text-[#777C4C]
                "
              >
                The Studio Pointe Experience
              </span>
            </motion.div>

            <motion.h2
              {...reveal(0.1)}
              className="
                font-display
                text-[clamp(2.8rem,8vw,4.8rem)]
                font-normal leading-[1.02]
                tracking-[-0.05em] text-[#292D1B]
              "
            >
              Your home.

              <span className="mt-1 block italic text-[#777C4C]">
                Your Hollywood.
              </span>
            </motion.h2>

            <motion.p
              {...reveal(0.2)}
              className="
                mt-6 max-w-lg text-sm
                leading-[1.9] text-[#62654F]
              "
            >
              Discover a welcoming community with thoughtfully
              designed apartments, high-speed internet, air
              conditioning, on-site parking, and the everyday
              conveniences that make a place feel like home.
            </motion.p>

            {/* FLOOR PLAN CARDS */}

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {FLOOR_PLANS.map((plan, index) => (
                <motion.div key={plan.id} {...reveal(0.15 + index * 0.15)}>
                  <FloorPlanCard plan={plan} />
                </motion.div>
              ))}
            </div>

            {/* ACTION BUTTONS */}

            <motion.div {...reveal(0.2)} className="mt-8">
              <HeroButtons />
            </motion.div>

            {/* CONTACT INFORMATION */}

            <motion.div {...reveal(0.25)} className="mt-8">
              <ContactInformation />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
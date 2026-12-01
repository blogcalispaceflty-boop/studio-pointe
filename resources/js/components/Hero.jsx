import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useMotionTemplate,
  cubicBezier,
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
} from "lucide-react";

// PROPERTY IMAGES
import hero from "../../images/sphero.png";
import hero1 from "../../images/1BR New Pictures/5.webp";
import hero2 from "../../images/1BR Unit/13.webp";

import cloud from "../../video/clhero.mp4";

const EASE = [0.22, 1, 0.36, 1];
const SCROLL_EASE = cubicBezier(0.65, 0, 0.35, 1);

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
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.25 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: EASE },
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
  const sectionRef = useRef(null);
  const experienceRef = useRef(null);

  const reducedMotion = useReducedMotion();

  /* MAIN HERO SCROLL ANIMATION */

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, SMOOTH_SPRING);

  /* Frame: full screen -> floating rounded card */
  const frameRange = [0.12, 0.75];
  const frameEase = { ease: SCROLL_EASE };

  const frameScale = useTransform(progress, frameRange, [1, 0.74], frameEase);
  const frameY = useTransform(progress, frameRange, ["0%", "-9%"], frameEase);
  const frameRadius = useTransform(progress, frameRange, [0, 48], frameEase);
  const frameShadow = useTransform(
    progress,
    frameRange,
    [
      "0px 0px 0px rgba(41,45,27,0)",
      "0px 40px 90px rgba(41,45,27,0.28)",
    ],
    frameEase
  );

  /* Image: slow cinematic push-in, then settles back */
  const imageScale = useTransform(progress, [0, 0.45, 1], [1, 1.14, 1.02]);
  const cloudY = useTransform(progress, [0, 1], [0, -40]);
  const shadeOpacity = useTransform(progress, [0, 0.5], [1, 0.3]);

  /* Text: each layer leaves at its own speed */
  const eyebrowY = useTransform(progress, [0, 0.38], [0, -60]);
  const headlineY = useTransform(progress, [0, 0.38], [0, -120]);
  const headlineScale = useTransform(progress, [0, 0.38], [1, 0.92]);
  const bodyY = useTransform(progress, [0, 0.38], [0, -180]);
  const textOpacity = useTransform(progress, [0.04, 0.32], [1, 0]);
  const textBlur = useTransform(progress, [0.04, 0.32], [0, 12]);
  const textFilter = useMotionTemplate`blur(${textBlur}px)`;
  const textVisibility = useTransform(progress, (value) =>
    value > 0.33 ? "hidden" : "visible"
  );

  /* Closing caption: lines rise out of a mask */
  const captionOpacity = useTransform(progress, [0.55, 0.72], [0, 1]);
  const captionEyebrowY = useTransform(progress, [0.55, 0.78], [24, 0]);
  const captionTitleY = useTransform(
    progress,
    [0.6, 0.88],
    ["110%", "0%"],
    frameEase
  );

  /* Thin progress line */
  const progressOpacity = useTransform(progress, [0, 0.05, 0.9, 1], [0, 1, 1, 0]);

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

  /* Scroll-linked style for one text layer */
  const textLayer = (y, extra = {}) =>
    reducedMotion
      ? undefined
      : { y, opacity: textOpacity, filter: textFilter, ...extra };

  return (
    <>
      {/* ============================================
          HERO SECTION
      ============================================ */}

      <section
        ref={sectionRef}
        className="relative bg-[#F9F7F2] text-[#292D1B]"
        style={{ height: reducedMotion ? "auto" : "260svh" }}
      >
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
          <motion.div
            style={reducedMotion ? undefined : {
              scale: frameScale,
              y: frameY,
              borderRadius: frameRadius,
              boxShadow: frameShadow,
            }}
            className="relative isolate h-full w-full overflow-hidden bg-[#BBD1DF] will-change-transform"
          >
            <motion.div
              style={reducedMotion ? undefined : { scale: imageScale }}
              className="absolute inset-0 origin-bottom"
            >
              {/* Inner wrapper handles the page-load zoom */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="absolute inset-0"
              >
                <img
                  src={hero}
                  alt="Studio Pointe Apartments exterior"
                  fetchPriority="high"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover object-bottom"
                />
                {!reducedMotion && (
                  <motion.video
                    src={cloud}
                    autoPlay muted loop playsInline preload="metadata"
                    aria-hidden="true" tabIndex={-1}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[52%] w-full object-cover object-center"
                    style={{
                      y: cloudY,
                      maskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 95%)",
                      WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 52%, transparent 95%)",
                    }}
                  />
                )}
              </motion.div>
            </motion.div>

            <motion.div
              style={reducedMotion ? undefined : { opacity: shadeOpacity }}
              className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/20"
            />

            <motion.div
              variants={heroStagger}
              initial={reducedMotion ? false : "hidden"}
              animate="show"
              style={reducedMotion ? undefined : { visibility: textVisibility }}
              className="absolute inset-x-0 top-[12%] z-10 mx-auto max-w-5xl px-5 text-center text-white sm:top-[18%] sm:px-10"
            >
              <motion.div style={textLayer(eyebrowY)}>
                <motion.p variants={heroItem} className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/90">
                  Studio Pointe Apartments · Hollywood
                </motion.p>
              </motion.div>

              <motion.div style={textLayer(headlineY, { scale: headlineScale })}>
                <motion.h1 variants={heroItem} className="font-display text-[clamp(3rem,7vw,7rem)] font-normal leading-[0.98] tracking-[-0.055em]">
                  Find your <span className="italic text-[#F0E7B7]">kind of home.</span>
                </motion.h1>
              </motion.div>

              <motion.div style={textLayer(bodyY)}>
                <motion.p variants={heroItem} className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/95 sm:text-base">
                  Thoughtfully designed studio and one-bedroom apartments in the heart of historic Hollywood.
                </motion.p>
                <motion.div variants={heroItem} className="mt-7 flex flex-wrap justify-center gap-4">
                  <Link to="/contact" className="inline-flex min-h-12 items-center gap-3 bg-[#F9F7F2] px-6 text-sm font-medium text-[#505728] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9E8D9]">
                    <CalendarDays size={18} /> Schedule a Tour <ArrowUpRight size={16} />
                  </Link>
                  <Link to="/gallery" className="inline-flex min-h-12 items-center gap-3 border border-white/70 px-6 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15">
                    Explore Gallery <ArrowRight size={16} />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.button
              style={reducedMotion ? undefined : { opacity: textOpacity, visibility: textVisibility }}
              type="button"
              onClick={scrollToExperience}
              className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-white"
            >
              <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.22em]">Discover Studio Pointe</span>
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70"
              >
                <ArrowDown size={20} />
              </motion.span>
            </motion.button>
          </motion.div>

          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: captionOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-[3%] px-4 text-center"
            >
              <motion.p style={{ y: captionEyebrowY }} className="text-[10px] uppercase tracking-[0.25em] text-[#777C4C]">
                The Studio Pointe Experience
              </motion.p>
              <div className="mt-2 overflow-hidden pb-2">
                <motion.p style={{ y: captionTitleY }} className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-none text-[#505728]">
                  Your <span className="italic">Hollywood.</span>
                </motion.p>
              </div>
            </motion.div>
          )}

          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: progress, opacity: progressOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] origin-left bg-[#777C4C]"
            />
          )}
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
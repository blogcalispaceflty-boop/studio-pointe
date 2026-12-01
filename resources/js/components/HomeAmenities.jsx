import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CarFront,
  WashingMachine,
  Wind,
  CookingPot,
  Wifi,
  CigaretteOff,
  Waves,
  ShieldCheck,
  Trees,
  Check,
  ArrowUpRight,
  Flame,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

import livingImage from "../../images/Unit Pictures/4.webp";
import kitchenImage from "../../images/3.webp";

const EASE = [0.22, 1, 0.36, 1];

// =========================================
// IN-HOME FEATURES
// =========================================
const apartmentFeatures = [
  "Air Conditioning with in-unit climate control",
  "Contemporary oven and kitchen range",
  "Smoke-free living environment for optimal wellness",
  "High-speed fiber & broadband internet readiness",
  "Ample kitchen cabinetry and generous pantry space",
  "Spacious closets with built-in wardrobe shelving",
  "Modern vinyl plank & plush carpet options",
  "Energy-efficient refrigerator and garbage disposal",
];

// =========================================
// COMMUNITY AMENITIES
// Explicitly includes: Laundry Facilities, Air Conditioning, Oven, etc.
// =========================================
const amenities = [
  {
    icon: WashingMachine,
    title: "Laundry Facilities",
    description:
      "Modern, well-maintained on-site laundry facilities with smart card/app payment options, making wash days effortless without leaving the building.",
    tag: "Essential Convenience",
    badge: "Key Amenity",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    description:
      "Efficient in-home air conditioning systems to maintain crisp, comfortable temperatures all year round during warm Los Angeles days.",
    tag: "Year-Round Comfort",
    badge: "In-Unit Comfort",
  },
  {
    icon: CookingPot,
    title: "Modern Oven & Range",
    description:
      "Functional chef-ready kitchens complete with full-sized ovens, reliable burner cooktops, and durable countertops for culinary creations.",
    tag: "Culinary Space",
    badge: "Kitchen Feature",
  },
  {
    icon: CarFront,
    title: "On-Site Parking",
    description:
      "Reserved and covered resident parking spaces within the property, providing secure and hassle-free vehicle access in central Hollywood.",
    tag: "Resident Ease",
    badge: "Gated Access",
  },
  {
    icon: Wifi,
    title: "High-Speed Internet Access",
    description:
      "High-bandwidth broadband connectivity throughout, perfectly tuned for streaming 4K media, remote work, video conferences, and gaming.",
    tag: "Connectivity",
    badge: "Tech Ready",
  },
  {
    icon: CigaretteOff,
    title: "Smoke-Free Options",
    description:
      "Committed smoke-free living policies that prioritize fresh air, enhanced fire safety, and a cleaner community atmosphere for all residents.",
    tag: "Wellness Living",
    badge: "Clean Air",
  },
  {
    icon: Waves,
    title: "Swimming Pool & Patio",
    description:
      "Sparkling on-site swimming pool surrounded by a tranquil sundeck, offering the perfect spot to cool off and unwind in the California sunshine.",
    tag: "Outdoor Leisure",
    badge: "Relaxation",
  },
  {
    icon: ShieldCheck,
    title: "Controlled Access Entry",
    description:
      "Gated building perimeter with secure intercom entry, offering peace of mind and quiet privacy on Wilton Place.",
    tag: "Peace of Mind",
    badge: "Secure Living",
  },
  {
    icon: Trees,
    title: "Lush Courtyard Grounds",
    description:
      "Beautifully manicured interior courtyard spaces with mature landscaping providing a quiet, green sanctuary in the heart of the city.",
    tag: "Community",
    badge: "Courtyard Oasis",
  },
];

function ParallaxImage({ src, alt, className = "", reduceMotion, delay = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }
      }
      whileInView={{
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 1.1,
        delay,
        ease: EASE,
      }}
      className={`group relative overflow-hidden bg-sunrise-card ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-105">
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={reduceMotion ? undefined : { y: imageY }}
          className="absolute -top-[10%] h-[120%] w-full object-cover"
        />
      </div>
    </motion.div>
  );
}

export default function HomeAmenitiesSection() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState("all");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: reduceMotion ? 0 : 0.8,
      delay: reduceMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-sunrise-background py-20 text-sunrise-heading md:py-28 lg:py-36"
    >
      {/* BACKGROUND WATERMARK */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: watermarkX }}
        className="pointer-events-none absolute right-0 top-0 select-none whitespace-nowrap font-display text-[8rem] italic leading-none text-sunrise-heading/[0.03] md:text-[14rem]"
      >
        Studio Pointe Living
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* =================================
            SECTION HEADING
        ================================= */}
        <div className="mb-12 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div {...reveal()} className="mb-6 flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sunrise-border text-xs text-sunrise-accent">
                02
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent sm:text-xs">
                Community & Apartment Amenities
              </span>
            </motion.div>

            <h2 className="font-display text-[clamp(2.6rem,5.5vw,6rem)] leading-[1.02] tracking-[-0.04em]">
              <span className="block">Thoughtfully Curated.</span>
              <span className="block italic text-sunrise-accent">
                Everyday Ease in Los Angeles.
              </span>
            </h2>
          </div>

          <motion.p
            {...reveal(0.15)}
            className="max-w-md text-sm leading-8 text-sunrise-text md:text-base lg:col-span-4"
          >
            Studio Pointe Apartments blends essential comforts—like on-site
            laundry facilities, reliable air conditioning, and full-featured ovens—with
            on-site parking and high-speed connectivity to elevate your daily routine.
          </motion.p>
        </div>

        {/* =================================
            APARTMENT & KITCHEN SPOTLIGHT
        ================================= */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT IMAGE COMPOSITION */}
          <div className="relative pb-12 lg:col-span-7">
            <ParallaxImage
              src={livingImage}
              alt="Studio Pointe apartment interior in Los Angeles, CA"
              reduceMotion={reduceMotion}
              className="h-[360px] rounded-t-[100px] rounded-b-3xl sm:h-[460px] sm:rounded-t-[140px] lg:h-[560px] lg:rounded-t-[170px]"
            />

            {/* FLOATING HIGHLIGHT CARD */}
            <motion.div
              {...reveal(0.2)}
              className="absolute -bottom-2 left-3 right-3 rounded-2xl border border-sunrise-border bg-sunrise-surface p-5 shadow-sunrise sm:left-8 sm:right-8 sm:p-7"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-sunrise-accent" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent sm:text-xs">
                    Comfort & Function
                  </p>
                </div>
                <span className="rounded-full bg-sunrise-light px-2.5 py-1 text-[10px] font-medium text-sunrise-heading">
                  Hollywood Studio District
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-sunrise-border/60 pt-4 text-center">
                <div className="border-r border-sunrise-border/60 pr-2">
                  <p className="text-[10px] uppercase tracking-wider text-sunrise-muted">Cooling</p>
                  <p className="font-display text-lg font-semibold text-sunrise-heading">Air Conditioned</p>
                </div>
                <div className="border-r border-sunrise-border/60 px-2">
                  <p className="text-[10px] uppercase tracking-wider text-sunrise-muted">Cooking</p>
                  <p className="font-display text-lg font-semibold text-sunrise-heading">Oven & Range</p>
                </div>
                <div className="pl-2">
                  <p className="text-[10px] uppercase tracking-wider text-sunrise-muted">Care</p>
                  <p className="font-display text-lg font-semibold text-sunrise-heading">On-Site Laundry</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="lg:col-span-5">
            <ParallaxImage
              src={kitchenImage}
              alt="Modern oven and kitchen in Studio Pointe Apartments"
              reduceMotion={reduceMotion}
              delay={0.15}
              className="h-[240px] rounded-2xl sm:h-[290px]"
            />

            <motion.div {...reveal(0.2)} className="mt-8">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">
                In-Home Amenities
              </p>

              <h3 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Modern essentials,
                <br />
                <span className="italic text-sunrise-accent">warmly delivered.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-sunrise-text">
                Every apartment is appointed with practical home comforts to simplify your routine. From climate-controlled air conditioning to bake-ready ovens and generous storage, your home is designed to recharge your spirits.
              </p>

              {/* FEATURES LIST */}
              <div className="mt-6 space-y-2">
                {apartmentFeatures.slice(0, 5).map((item, index) => (
                  <motion.div
                    key={item}
                    {...reveal(index * 0.05)}
                    className="flex items-center gap-3 border-b border-sunrise-border/50 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sunrise-light text-sunrise-heading">
                      <Check size={13} strokeWidth={2.2} />
                    </span>
                    <span className="text-xs font-medium text-sunrise-text sm:text-sm">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* =================================
            COMMUNITY AMENITIES GRID
        ================================= */}
        <div className="mt-20 border-t border-sunrise-border pt-16 md:mt-28 md:pt-20">
          <motion.div
            {...reveal()}
            className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-sunrise-accent" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">
                  Full Community Directory
                </p>
              </div>

              <h2 className="font-display text-[clamp(2.3rem,4.5vw,4.5rem)] leading-[1.05] tracking-[-0.04em]">
                Community amenities
                <br />
                <span className="italic text-sunrise-accent">at your doorstep.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-sunrise-text">
              Studio Pointe Apartments combines dedicated management with everyday amenities to ensure a comfortable, connected living experience in central Los Angeles.
            </p>
          </motion.div>

          {/* AMENITY CARDS */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map(
              ({ icon: Icon, title, description, tag, badge }, index) => (
                <motion.div
                  key={title}
                  {...reveal(index * 0.05)}
                  className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-sunrise-border bg-sunrise-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sunrise-accent hover:shadow-sunrise sm:p-7"
                >
                  <div>
                    {/* CARD HEADER */}
                    <div className="mb-5 flex items-start justify-between">
                      <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-sunrise-light text-sunrise-heading transition-colors duration-300 group-hover:bg-sunrise-button group-hover:text-white">
                        <Icon size={24} strokeWidth={1.7} />
                      </div>

                      <span className="rounded-full border border-sunrise-border/80 bg-sunrise-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-sunrise-muted">
                        {badge}
                      </span>
                    </div>

                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
                      {tag}
                    </p>

                    <h3 className="font-display text-2xl font-medium tracking-tight text-sunrise-heading">
                      {title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-6 text-sunrise-text">
                      {description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-sunrise-border/60 pt-4 text-xs font-semibold text-sunrise-heading">
                    <span className="text-[11px] text-sunrise-muted">Verified Feature</span>
                    <span className="flex items-center gap-1 text-sunrise-accent">
                      Available <Check size={14} />
                    </span>
                  </div>
                </motion.div>
              )
            )}
          </div>
        </div>

        {/* =================================
            BOTTOM CTA
        ================================= */}
        <motion.div
          {...reveal()}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-sunrise-border bg-sunrise-light/60 p-8 sm:flex-row sm:items-center sm:p-10"
        >
          <div>
            <p className="font-display text-2xl italic tracking-tight text-sunrise-heading sm:text-3xl md:text-4xl">
              Experience Studio Pointe in Person.
            </p>
            <p className="mt-2 max-w-lg text-xs leading-6 text-sunrise-text sm:text-sm">
              Our friendly leasing staff is ready to answer questions, guide you through available floor plans, and arrange a personalized community walkthrough.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-sunrise-button px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-sunrise-surface transition-all hover:bg-sunrise-hover hover:shadow-md"
          >
            <span>Schedule a Visit</span>
            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

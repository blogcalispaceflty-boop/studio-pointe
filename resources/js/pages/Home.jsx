import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  BedDouble,
  Bath,
  Maximize,
  CookingPot,
  LayoutGrid,
  Sun,
  AirVent,
  Wifi,
  ShieldCheck,
  Wrench,
  Leaf,
  Car,
  MapPin,
  Footprints,
  Bus,
  Bike,
  Phone,
  Calendar,
  Trees,
  Building2,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import Hero from "../components/Hero";

import flower from '../../video/flower.mp4'

import interiorImage from "../../images/1BR Unit/6.webp";
import detailImage from "../../images/1.webp";

const EASE = [0.22, 1, 0.36, 1];

// ============================================
// PROPERTY DATA
// ============================================

const ADDRESS = "915 N Wilton Place, Los Angeles, CA 90038";
const PHONE = "+13234673800";

const FLOOR_PLANS = [
  {
    title: "Studio Residence",
    area: "550",
    beds: "Studio",
    baths: 1,
  },
  {
    title: "One Bedroom",
    area: "850",
    beds: "1 Bed",
    baths: 1,
  },
];

const APARTMENT_FEATURES = [
  {
    icon: BedDouble,
    title: "Spacious Bedroom",
    description: "Comfortable bedroom with closet space.",
  },
  {
    icon: Bath,
    title: "Large Bathroom",
    description: "Spacious and functional bathroom.",
  },
  {
    icon: CookingPot,
    title: "Spacious Kitchen",
    description: "Generous space for everyday cooking.",
  },
  {
    icon: LayoutGrid,
    title: "Well-Designed Layout",
    description: "Thoughtfully arranged living spaces.",
  },
  {
    icon: Sun,
    title: "Bright Living Area",
    description: "A bright and welcoming atmosphere.",
  },
  {
    icon: AirVent,
    title: "Air Conditioning & Heating",
    description: "Comfort throughout the seasons.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi",
    description: "Stay connected from the comfort of home.",
  },
];

const COMMUNITY_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Controlled Access",
    description: "Controlled entry to the community.",
  },
  {
    icon: Wrench,
    title: "On-Site Maintenance",
    description: "Convenient maintenance support.",
  },
  {
    icon: Leaf,
    title: "Well-Maintained Community",
    description: "Clean and welcoming surroundings.",
  },
  {
    icon: Car,
    title: "Parking Available",
    description: "Convenient parking options.",
  },
];

const NEIGHBORHOOD_SCORES = [
  {
    icon: Footprints,
    score: 92,
    title: "Walk Score",
  },
  {
    icon: Bus,
    score: 65,
    title: "Transit Score",
  },
  {
    icon: Bike,
    score: 78,
    title: "Bike Score",
  },
  {
    icon: Car,
    score: 88,
    title: "Drivability",
  },
];

const DESTINATIONS = [
  {
    icon: Building2,
    title: "Sunset Boulevard",
    distance: "0.3 mi",
    time: "5 min walk",
  },
  {
    icon: Trees,
    title: "Runyon Canyon",
    distance: "2.6 mi",
    time: "9 min drive",
  },
  {
    icon: Bus,
    title: "Metro B Line Station",
    distance: "0.8 mi",
    time: "15 min walk",
  },
  {
    icon: Car,
    title: "Hollywood Burbank Airport",
    distance: "11.5 mi",
    time: "20 min drive",
  },
];

// ============================================
// REUSABLE SCROLL ANIMATION
// ============================================

function Reveal({
  children,
  className = "",
  delay = 0,
  distance = 30,
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: distance }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.8,
        delay: reducedMotion ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================
// BALCONY GRILL SVG
// ============================================

function GrillPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="258"
        height="178"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {Array.from({ length: 16 }).map((_, index) => (
        <path
          key={index}
          d={`M${8 + index * 16} 0V180`}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}

      <path
        d="M0 20H260 M0 90H260 M0 160H260"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

// ============================================
// ARCHITECTURAL WINDOW SVG
// ============================================

function WindowPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="10"
        y="10"
        width="180"
        height="180"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <rect
        x="24"
        y="24"
        width="152"
        height="152"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M100 24V176 M24 100H176"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M44 24V176 M156 24V176"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

// ============================================
// SECTION LABEL
// ============================================

function SectionLabel({ number, title, dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`
          flex h-9 w-9 shrink-0 items-center
          justify-center text-xs font-medium
          ${
            dark
              ? "bg-[#E9E8D9] text-[#292D1B]"
              : "bg-[#505728] text-white"
          }
        `}
      >
        {number}
      </span>

      <span
        className={`
          text-[10px] font-semibold uppercase
          tracking-[0.2em] sm:text-xs
          ${
            dark
              ? "text-[#E9E8D9]"
              : "text-[#292D1B]"
          }
        `}
      >
        {title}
      </span>

      <span className="h-px w-10 bg-[#A69A5C]" />
    </div>
  );
}

// ============================================
// PRIMARY BUTTON
// ============================================

function PrimaryButton({
  to,
  children,
  yellow = false,
}) {
  return (
    <Link
      to={to}
      className={`
        group relative inline-flex min-h-12
        items-center justify-between
        gap-6 overflow-hidden px-5 py-3
        text-xs font-semibold
        transition-colors duration-300
        sm:min-h-14 sm:px-6
        ${
          yellow
            ? "bg-[#E9E8D9] text-[#292D1B] hover:bg-white"
            : "bg-[#505728] text-white hover:bg-[#363D1D]"
        }
      `}
    >
      <span className="relative z-10">
        {children}
      </span>

      <ArrowUpRight
        size={19}
        strokeWidth={1.5}
        className="
          relative z-10
          transition-transform duration-300
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
        "
      />

      <span
        aria-hidden="true"
        className="
          absolute inset-y-0 right-0
          w-[3px] bg-[#A69A5C]
        "
      />
    </Link>
  );
}


// ============================================
// APARTMENT FEATURE CARD
// ============================================

function FlowerCorner({ className = "" }) {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;
  const mask = "radial-gradient(ellipse at top right, black 0%, black 35%, transparent 78%)";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute right-0 top-0 z-0 h-40 w-44 overflow-hidden mix-blend-multiply sm:h-56 sm:w-64 lg:h-72 lg:w-80 ${className}`} style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <video src={flower} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} className="h-full w-full object-cover object-left-top opacity-80" />
    </div>
  );
}

function ApartmentFeatureCard({ item, index }) {
  const Icon = item.icon;
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group relative flex h-full min-h-48 flex-col overflow-hidden border border-[#DADBCD] bg-white p-6 transition-colors duration-500 hover:bg-[#E9E8D9] sm:p-8">
        <WindowPattern className="pointer-events-none absolute -bottom-12 -right-12 w-36 text-[#777C4C]/10 transition-transform duration-700 group-hover:-translate-x-4" />
        <div className="relative flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-tl-2xl border border-[#777C4C]/35 text-[#505728]"><Icon size={25} strokeWidth={1.4} /></span>
          <span className="text-xs tracking-widest text-[#777C4C]">0{index + 1}</span>
        </div>
        <h3 className="relative mt-7 font-display text-2xl leading-tight text-[#292D1B]">{item.title}</h3>
        <p className="relative mt-2 text-sm leading-6 text-[#62654F]">{item.description}</p>
      </article>
    </Reveal>
  );
}

function FeaturesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F9F7F2] py-20 text-[#292D1B] md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative pb-12 pr-8">
            <div className="absolute inset-0 bottom-6 left-5 rounded-tl-[90px] border border-[#777C4C]/40" />
            <img src={interiorImage} alt="Studio Pointe apartment interior" loading="lazy" className="relative aspect-[5/4] w-full rounded-tl-[90px] object-cover" />
            <img src={detailImage} alt="Studio Pointe property detail" loading="lazy" className="absolute bottom-0 right-0 aspect-[4/3] w-[43%] rounded-br-[45px] border-8 border-[#F9F7F2] object-cover" />
          </Reveal>
          <Reveal>
            <SectionLabel number="01" title="Find your space" />
            <h2 className="mt-6 font-display text-[clamp(3rem,6vw,5rem)] leading-none tracking-[-0.05em]">Room to live.<span className="mt-2 block italic text-[#777C4C]">Space to belong.</span></h2>
            <p className="mt-6 max-w-lg text-sm leading-8 text-[#62654F]">Discover thoughtfully arranged studio and one-bedroom residences at Studio Pointe.</p>
            <div className="mt-8 divide-y divide-[#DADBCD] border-y border-[#DADBCD]">
              {FLOOR_PLANS.map((plan) => (
                <div key={plan.title} className="flex flex-wrap items-center justify-between gap-3 py-5">
                  <div><h3 className="font-display text-2xl">{plan.title}</h3><p className="mt-2 flex items-center gap-3 text-xs text-[#62654F]"><BedDouble size={15} /> {plan.beds} <Bath size={15} /> {plan.baths} Bath</p></div>
                  <span className="flex items-center gap-2 text-sm text-[#505728]"><Maximize size={16} /> {plan.area} sq ft</span>
                </div>
              ))}
            </div>
            <div className="mt-7"><PrimaryButton to="/gallery">Explore Our Residences</PrimaryButton></div>
          </Reveal>
        </div>
        <Reveal className="mb-9 mt-24 grid items-end gap-5 lg:grid-cols-2">
          <div><SectionLabel number="02" title="Apartment Features" /><h2 className="mt-5 font-display text-[clamp(2.7rem,5vw,4.8rem)] leading-none tracking-[-0.045em]">Comfort in <span className="italic text-[#777C4C]">every detail.</span></h2></div>
          <p className="max-w-md text-sm leading-7 text-[#62654F] lg:justify-self-end">Welcoming interiors and everyday conveniences, thoughtfully arranged around your lifestyle.</p>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {APARTMENT_FEATURES.map((item,index) => <ApartmentFeatureCard key={item.title} item={item} index={index} />)}
          <Reveal className="h-full"><Link to="/gallery" className="group relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-br-[50px] bg-[#505728] p-7 text-white"><GrillPattern className="absolute -right-10 -top-10 w-40 text-white/15" /><Sun size={32} strokeWidth={1.3} /><span className="relative font-display text-3xl italic">Feel at home.</span><span className="flex items-center gap-2 text-xs">Explore Gallery <ArrowUpRight size={16} /></span></Link></Reveal>
        </div>
        <Reveal className="mt-16 grid overflow-hidden border border-[#DADBCD] lg:grid-cols-[1fr_2fr]">
          <div className="relative overflow-hidden bg-[#E9E8D9] p-8 sm:p-10"><GrillPattern className="absolute -bottom-10 -right-10 w-40 text-[#777C4C]/15" /><Building2 size={32} strokeWidth={1.4} /><h3 className="relative mt-8 font-display text-4xl">Beyond <span className="block italic text-[#777C4C]">your door.</span></h3><p className="relative mt-5 text-sm leading-7 text-[#62654F]">A welcoming community designed around everyday comfort.</p></div>
          <div className="grid gap-px bg-[#DADBCD] sm:grid-cols-2">{COMMUNITY_FEATURES.map(({icon:Icon,title,description}) => <article key={title} className="bg-white p-7"><Icon size={27} strokeWidth={1.4} className="text-[#777C4C]" /><h4 className="mt-5 font-display text-2xl">{title}</h4><p className="mt-2 text-sm leading-6 text-[#62654F]">{description}</p></article>)}</div>
        </Reveal>
      </div>
    </section>
  );
}

function NeighborhoodSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#E9E8D9] py-20 text-[#292D1B] md:py-28">
      <WindowPattern className="pointer-events-none absolute -right-20 -top-20 w-96 text-[#777C4C]/10" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal><SectionLabel number="03" title="The Neighborhood" /><h2 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-[-0.05em]">Hollywood, <span className="italic text-[#777C4C]">right outside your door.</span></h2><p className="mt-6 max-w-2xl text-sm leading-8 text-[#62654F]">Discover local cafés, dining, entertainment, neighborhood shops, scenic outdoor spaces and convenient public transportation.</p></Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="grid grid-cols-2 gap-3">{NEIGHBORHOOD_SCORES.map(({icon:Icon,score,title}) => <div key={title} className="rounded-tl-[32px] border border-[#777C4C]/25 bg-[#F9F7F2] p-6"><Icon size={24} strokeWidth={1.4} className="text-[#777C4C]" /><div className="mt-4 font-display text-5xl">{score}<span className="text-xs text-[#62654F]"> /100</span></div><div className="mt-4 h-1 bg-[#DADBCD]"><motion.div initial={{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:0.8}} style={{width:`${score}%`}} className="h-full origin-left bg-[#777C4C] motion-reduce:!transform-none" /></div><p className="mt-3 text-xs uppercase tracking-wider">{title}</p></div>)}</Reveal>
          <Reveal className="border border-[#DADBCD] bg-white p-6 sm:p-9"><div className="flex items-center justify-between"><h3 className="font-display text-3xl">Nearby destinations.</h3><MapPin className="text-[#777C4C]" /></div><div className="mt-6 divide-y divide-[#DADBCD] border-y border-[#DADBCD]">{DESTINATIONS.map(({icon:Icon,title,distance,time}) => <div key={title} className="flex items-center gap-4 py-5"><Icon size={23} strokeWidth={1.4} className="shrink-0 text-[#777C4C]" /><div className="flex-1"><h4 className="text-sm font-medium">{title}</h4><p className="mt-1 text-xs text-[#62654F]">{distance} · {time}</p></div></div>)}</div><div className="mt-6"><PrimaryButton to="/neighborhood">Explore the Neighborhood</PrimaryButton></div></Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F9F7F2] py-20 text-[#292D1B] md:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="grid overflow-hidden rounded-tr-[70px] border border-[#DADBCD] lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden bg-[#505728] p-8 text-white sm:p-12"><GrillPattern className="absolute -bottom-12 -right-12 w-64 text-white/10" /><p className="text-xs uppercase tracking-[0.2em] text-white/75">04 / Plan your visit</p><h2 className="relative mt-7 font-display text-[clamp(3rem,6vw,5rem)] leading-none">Come home to <span className="block italic text-[#E9E8D9]">Studio Pointe.</span></h2><p className="relative mt-6 max-w-lg text-sm leading-8 text-white/85">Connect with our leasing team to learn more about apartment homes, availability and scheduling your personal tour.</p><p className="relative mt-7 flex items-center gap-3 text-sm"><MapPin size={19} className="shrink-0" />{ADDRESS}</p></div>
          <div className="flex flex-col justify-center bg-white p-8 sm:p-12"><Calendar size={32} strokeWidth={1.4} className="text-[#777C4C]" /><h3 className="mt-5 font-display text-4xl">We'd love to meet you.</h3><p className="mt-4 text-sm leading-7 text-[#62654F]">Discover your next apartment home.</p><div className="mt-7 flex flex-col gap-3"><PrimaryButton to="/contact">Schedule a Tour</PrimaryButton><a href={`tel:${PHONE}`} className="flex items-center justify-between gap-3 border border-[#777C4C]/40 px-5 py-4 text-sm text-[#505728]"><Phone size={17} /> (323) 467-3800 <ArrowUpRight size={17} /></a></div></div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="bg-[#F9F7F2] font-sans text-[#292D1B]">

      {/* EXISTING HERO SECTION */}
      <Hero />


      {/* APARTMENT & COMMUNITY FEATURES */}
      <FeaturesSection />

      {/* NEIGHBORHOOD */}
      <NeighborhoodSection />

      {/* CONTACT */}
      <ContactSection />

    </main>
  );
}
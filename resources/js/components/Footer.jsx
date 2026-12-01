import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import StudioLogo from "./StudioLogo";

// ==========================================
// PROPERTY DETAILS
// ==========================================

const PROPERTY = {
  name: "Studio Pointe Apartments",
  address: "915 N Wilton Pl, Los Angeles, CA 90038",
  phone: "(323) 461-1504",
  phoneRaw: "+13234611504",
  email: "studiopointe@excelresidential.com",
};

// ==========================================
// NAVIGATION LINKS
// ==========================================

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Neighborhood", to: "/neighborhood" },
  { label: "Contact", to: "/contact" },
];

// ==========================================
// SOCIAL MEDIA
// ==========================================

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/excel_residential",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/excelresidential",
    icon: FaFacebookF,
  },
  {
    name: "X",
    href: "https://x.com/JoganiPinkal",
    icon: FaXTwitter,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/excel-residential-services-inc/",
    icon: FaLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@ExcelResidntial",
    icon: FaYoutube,
  },
];

const EASE = [0.22, 1, 0.36, 1];

function BuildingSilhouette() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 190" preserveAspectRatio="none" className="-mb-px block h-20 w-full sm:h-28 lg:h-44" fill="none">
      <path d="M0 190 V152 H180 V110 H340 V145 H480 V20 H980 V105 H1130 V145 H1320 V162 H1440 V190Z" fill="#E9E8D9" stroke="#A4A77B" strokeWidth="1.5" />
      <path d="M480 20H980 M480 73H980 M480 126H980" stroke="#777C4C" opacity=".5" />
      {Array.from({length: 24}, (_, i) => {
        const x = 500 + (i % 8) * 60;
        const y = 30 + Math.floor(i / 8) * 53;
        return <g key={i} stroke="#777C4C" strokeWidth="1.2" opacity=".65">
          <rect x={x} y={y} width="38" height="32" fill="#F9F7F2" />
          <path d={`M${x+19} ${y}v32 M${x-4} ${y+22}h46v16h-46z`} />
          {Array.from({length: 7}, (_, j) => <path key={j} d={`M${x+j*6} ${y+22}v16`} />)}
        </g>;
      })}
      {[100, 390, 1080, 1330].map((x) => <g key={x} stroke="#777C4C" strokeWidth="2" strokeLinecap="round"><path d={`M${x} 190V83 M${x} 83q-60 -35 -52 3 M${x} 83q60 -35 52 3 M${x} 83q-35 -65 -28 -25 M${x} 83q35 -65 28 -25`} /></g>)}
      <path d="M0 189H1440" stroke="#E9E8D9" strokeWidth="4" />
    </svg>
  );
}



export default function Footer() {
  const reducedMotion = useReducedMotion();
  const reveal = (delay = 0) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : delay, ease: EASE },
  });
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PROPERTY.address)}`;
  const contacts = [
    { icon: MapPin, label: 'Visit us', value: PROPERTY.address, href: mapUrl, external: true },
    { icon: Phone, label: 'Call us', value: PROPERTY.phone, href: `tel:${PROPERTY.phoneRaw}` },
    { icon: Mail, label: 'Email us', value: PROPERTY.email, href: `mailto:${PROPERTY.email}` },
  ];
  return (
    <footer className="relative text-[#292D1B]">
      <BuildingSilhouette />
      <div className="relative isolate overflow-hidden bg-[#E9E8D9]">
     
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none">
          <motion.span {...reveal()} className="whitespace-nowrap font-display text-[clamp(4rem,13vw,15rem)] leading-none tracking-[-0.07em] text-[#505728]/[0.06]">STUDIO POINTE</motion.span>
        </div>
        <svg aria-hidden="true" viewBox="0 0 240 160" fill="none" className="pointer-events-none absolute -bottom-8 -left-8 w-52 text-[#777C4C]/20">
          {Array.from({length: 16}, (_, i) => <path key={i} d={`M${i*16} 0V160`} stroke="currentColor" />)}
          <path d="M0 10H240 M0 80H240 M0 150H240" stroke="currentColor" />
        </svg>
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1.2fr] lg:gap-14 lg:py-16">
            <motion.div {...reveal()}>
              <Link to="/" aria-label="Studio Pointe Apartments Home" className="inline-flex w-full max-w-[240px]"><StudioLogo variant="horizontal" color="#292D1B" /></Link>
              <p className="mt-5 max-w-sm text-sm leading-7 text-[#62654F]">Comfortable apartment living, thoughtful details, and a welcoming place to call home. Discover your next chapter at Studio Pointe Apartments in Hollywood.</p>
              <p className="mt-4 font-display text-2xl italic text-[#505728]">Rooted in Hollywood.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map(({name, href, icon: Icon}) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${name}`} title={name} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#777C4C]/40 text-[#505728] transition-all hover:bg-[#505728] hover:text-white motion-safe:hover:-translate-y-1"><Icon size={15} /></a>)}
              </div>
            </motion.div>
            <motion.nav {...reveal(0.1)} aria-label="Footer navigation">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#505728]">Explore</h3>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-4 lg:grid-cols-1">
                {links.map(item => <li key={item.to}><Link to={item.to} className="group inline-flex items-center gap-2 text-sm text-[#62654F] hover:text-[#292D1B]"><span className="border-b border-transparent transition-colors group-hover:border-[#777C4C]">{item.label}</span><ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" /></Link></li>)}
              </ul>
            </motion.nav>
            <motion.div {...reveal(0.2)} className="min-w-0 md:col-span-2 lg:col-span-1">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#505728]">Find Us</h3>
              {contacts.map(({icon: Icon, label, value, href, external}) => <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group flex items-start gap-3 border-b border-[#777C4C]/20 py-4 first-of-type:pt-0 last:border-0"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#777C4C]/30 text-[#505728] transition-colors group-hover:bg-[#505728] group-hover:text-white"><Icon size={17} strokeWidth={1.5} /></span><span className="min-w-0 flex-1"><span className="block text-[10px] uppercase tracking-wider text-[#505728]">{label}</span><span className="mt-1 block break-words text-sm leading-6 text-[#62654F]">{value}</span></span><ArrowUpRight size={14} className="mt-1 shrink-0 text-[#505728]" /></a>)}
            </motion.div>
          </div>
        </div>
        <div className="relative z-10 border-t border-[#777C4C]/25 bg-[#F9F7F2]/80">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
            <p className="text-xs leading-6 text-[#62654F]">© {new Date().getFullYear()} {PROPERTY.name}. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-between gap-5"><span className="text-[10px] uppercase tracking-widest text-[#505728]">Design by NBS</span><button type="button" onClick={() => window.scrollTo({top: 0, behavior: reducedMotion ? 'auto' : 'smooth'})} className="group flex items-center gap-3 text-xs font-medium text-[#505728]">Back to Top <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#777C4C]/40 transition-colors group-hover:bg-[#505728] group-hover:text-white"><ArrowUp size={18} /></span></button></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

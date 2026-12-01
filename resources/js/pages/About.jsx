import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, MapPin, Phone, Mail, BedDouble, Bath, Maximize2, CarFront, WashingMachine, Users, Wrench, Trees, Check } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import heroImage from "../../images/1.webp";
import exteriorImage from "../../images/2.webp";
import interiorImage from "../../images/4.webp";
import flower from "../../video/flower.mp4";

const PROPERTY = {
  name: "Studio Pointe Apartments",
  address: "915 N Wilton Pl, Los Angeles, CA 90038",
  phone: "(323) 467-3800",
  phoneRaw: "+13234673800",
  email: "studiopointe@excelresidential.com",
};

const MAP_URL =
  "https://www.google.com/maps/place/915+N+Wilton+Pl,+Los+Angeles,+CA+90038";

const EASE = [0.22, 1, 0.36, 1];

// ==========================================
// RESIDENCES
// ==========================================

const residences = [
  {
    number: "01",
    title: "Studio Residence",
    beds: "Studio",
    baths: 1,
    area: 550,
    description:
      "An efficient, sunlit studio home featuring air conditioning, full oven, and streamlined Hollywood living.",
  },
  {
    number: "02",
    title: "One Bedroom",
    beds: 1,
    baths: 1,
    area: 850,
    description:
      "A spacious one-bedroom residence with expansive living room, full kitchen, dedicated bedroom retreat, and ample storage.",
  },
];

const apartmentFeatures = [
  "In-home air conditioning and climate control",
  "Full kitchen equipped with modern oven and cooktop",
  "Smoke-free living environment for enhanced wellness",
  "High-speed fiber and broadband internet capability",
  "Generous closet storage and built-in shelving",
  "On-site resident parking access",
];

const amenities = [
  {
    icon: WashingMachine,
    title: "On-Site Laundry",
    description:
      "Clean, modern laundry facilities right within the building for hassle-free clothing care.",
  },
  {
    icon: CarFront,
    title: "Resident Parking",
    description:
      "Dedicated on-site parking spaces providing secure vehicle accommodation in Hollywood.",
  },
  {
    icon: Users,
    title: "Professional Management",
    description:
      "Welcoming and responsive on-site management team dedicated to prompt resident service.",
  },
  {
    icon: Wrench,
    title: "Maintenance Services",
    description:
      "Skilled on-site maintenance services to keep your apartment functioning perfectly.",
  },
  {
    icon: Trees,
    title: "Courtyard Grounds",
    description:
      "Peaceful interior courtyard and landscaped areas providing a tranquil sanctuary.",
  },
  {
    icon: MapPin,
    title: "Prime Hollywood Location",
    description:
      "Steps from Sunset Boulevard, Runyon Canyon trails, and vibrant dining in Los Angeles.",
  },
];


const wrap = "relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
const heading = "font-display text-[clamp(2.7rem,5.5vw,5.6rem)] leading-[1.02] tracking-[-0.055em]";
function Reveal({children, className = "", delay = 0}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : {opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.12}} transition={{duration:reduced?0:0.8,delay:reduced?0:delay,ease:EASE}}>{children}</motion.div>;
}
function Label({number,children}) {
  return <div className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#505728]"><span className="flex size-9 items-center justify-center rounded-full border border-[#777C4C]/40">{number}</span><span className="h-px w-8 bg-[#777C4C]"/>{children}</div>;
}
function Button({to,children}) {
  return <Link to={to} className="group inline-flex min-h-12 w-fit items-center gap-5 rounded-full bg-[#505728] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#292D1B]">{children}<ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></Link>;
}
function Grill({className=""}) {
  return <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
    {Array.from({length:11},(_,i)=><path key={i} d={`M${10+i*22} 240 V${75+i*5} Q${10+i*22} 10 120 10 H240`} stroke="currentColor" strokeWidth="1"/>)}
    <path d="M0 185H240 M0 215H240" stroke="currentColor" strokeWidth="1"/>
  </svg>;
}
function FlowerLeft() {
  const reduced = useReducedMotion();
  const mask = "radial-gradient(ellipse at 15% 30%, black 0%, black 35%, transparent 78%)";
  if(reduced) return null;
  return <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-4 z-0 h-[230px] w-[250px] overflow-hidden opacity-40 mix-blend-multiply sm:h-[340px] sm:w-[380px] lg:h-[480px] lg:w-[520px] lg:opacity-70" style={{maskImage:mask,WebkitMaskImage:mask}}><video src={flower} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} className="h-full w-full object-cover object-left-top"/></div>;
}
function Photo({src,alt,className=""}) {
  const ref=useRef(null); const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
  const y=useTransform(scrollYProgress,[0,1],["-5%","5%"]);
  return <div ref={ref} className={`relative isolate overflow-hidden bg-[#DADBCD] ${className}`}><motion.img src={src} alt={alt} loading="lazy" style={reduced?undefined:{y}} className="absolute -top-[8%] h-[116%] w-full max-w-none object-cover"/></div>;
}
function AboutHero(){
  const ref=useRef(null); const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end start"]});
  const progress=useSpring(scrollYProgress,{stiffness:80,damping:28});
  const scale=useTransform(progress,[0,1],[1,1.12]);
  const y=useTransform(progress,[0,1],[0,-45]);
  const radius=useTransform(progress,[0,0.8],[100,0]);
  return <section ref={ref} className="relative isolate overflow-hidden bg-[#F9F7F2] pb-12 pt-28 sm:pt-32 lg:pt-40">
    <FlowerLeft/><Grill className="absolute -right-16 top-12 w-64 text-[#777C4C]/20"/>
    <div className={wrap}>
      <Reveal className="flex flex-wrap justify-between gap-3 border-b border-[#DADBCD] pb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#505728]"><span>About Studio Pointe</span><span>Hollywood / Los Angeles, CA</span></Reveal>
      <div className="grid items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
        <motion.div style={reduced?undefined:{y}} className="relative z-10"><Label number="01">Rooted in Hollywood</Label><h1 className="font-display text-[clamp(3.5rem,7vw,7.8rem)] leading-[0.95] tracking-[-0.06em]">A place to <span className="block italic text-[#777C4C]">grow into.</span></h1><p className="mt-6 max-w-md text-sm leading-8 text-[#62654F] sm:text-base">A serene residential enclave on North Wilton Place. Comfortable residences with air conditioning, modern ovens, and on-site laundry in Los Angeles.</p><div className="mt-7"><Button to="/contact">Schedule a Tour</Button></div><a href="#our-community" className="mt-7 inline-flex items-center gap-3 text-xs text-[#505728]"><ArrowDown size={18}/> Explore our community</a></motion.div>
        <Reveal className="relative pb-6 pr-5"><div className="absolute inset-0 left-5 top-5 rounded-tr-[100px] border border-[#777C4C]/50"/><motion.div style={{borderTopRightRadius:reduced?100:radius}} className="relative h-[340px] overflow-hidden sm:h-[460px] lg:h-[590px]"><motion.img src={heroImage} alt="Studio Pointe Apartments in Hollywood" fetchPriority="high" style={reduced?undefined:{scale}} className="h-full w-full object-cover"/></motion.div><div className="absolute bottom-0 right-0 bg-[#505728] px-6 py-4 text-white"><p className="text-[10px] uppercase tracking-widest">Los Angeles, CA</p><p className="mt-2 font-display text-2xl italic">Studio Pointe.</p></div></Reveal>
      </div>
      <div className="grid grid-cols-2 gap-4 border-y border-[#DADBCD] py-5 sm:grid-cols-3"><div><p className="font-display text-3xl">550–850</p><p className="text-xs text-[#62654F]">Approx. sq. ft.</p></div><div><p className="font-display text-3xl">2</p><p className="text-xs text-[#62654F]">Residence types</p></div><div className="col-span-2 flex items-center gap-2 text-xs text-[#62654F] sm:col-span-1"><MapPin size={18}/>{PROPERTY.address}</div></div>
    </div>
  </section>;
}
function Introduction(){return <section id="our-community" className="scroll-mt-24 bg-[#E9E8D9] py-20 lg:py-28"><div className={`${wrap} grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]`}><Reveal><Photo src={exteriorImage} alt="Studio Pointe residential grounds" className="h-[380px] rounded-tl-[100px] sm:h-[530px]"/></Reveal><Reveal><Label number="02">Our Community</Label><h2 className={heading}>Space for the <span className="block italic text-[#777C4C]">life you live.</span></h2><p className="mt-6 text-sm leading-8 text-[#62654F]">Welcome to Studio Pointe Apartments at 915 N Wilton Place in Los Angeles. Our community brings together comfortable homes, functional layouts and everyday conveniences in the heart of Hollywood.</p><p className="mt-4 text-sm leading-8 text-[#62654F]">Studio and one-bedroom apartment layouts, air conditioning, modern ovens, on-site laundry facilities and dedicated parking make everyday living convenient.</p><div className="mt-8"><Button to="/contact">Get to Know Studio Pointe</Button></div></Reveal></div></section>}
function ApartmentFeatures(){return <section className="bg-[#F9F7F2] py-20 lg:py-28"><div className={wrap}><Reveal className="mb-12 grid items-end gap-6 lg:grid-cols-2"><div><Label number="03">Inside Your Home</Label><h2 className={heading}>Thoughtful spaces. <span className="block italic text-[#777C4C]">Simple living.</span></h2></div><p className="max-w-md text-sm leading-8 text-[#62654F] lg:justify-self-end">Studio and one-bedroom residences offer approximately 550–850 square feet of comfortable, functional living space.</p></Reveal><div className="grid gap-5 lg:grid-cols-2"><Photo src={interiorImage} alt="Studio Pointe apartment interior" className="min-h-[340px] rounded-br-[85px]"/><div className="grid gap-3 sm:grid-cols-2">{apartmentFeatures.map((feature,index)=><Reveal key={feature} delay={index*0.06} className="h-full"><div className="group flex h-full min-h-32 flex-col justify-between rounded-tl-[30px] border border-[#DADBCD] bg-white p-5 transition-colors hover:bg-[#E9E8D9]"><div className="flex justify-between text-[#777C4C]"><Check size={22}/><span className="text-xs">0{index+1}</span></div><p className="mt-5 text-sm leading-6">{feature}</p></div></Reveal>)}</div></div><div className="mt-8"><Button to="/amenities">Discover Apartment Features</Button></div></div></section>}
function Residences(){return <section className="relative isolate overflow-hidden bg-[#E9E8D9] py-20 lg:py-28"><Grill className="absolute -right-10 top-0 w-80 text-[#777C4C]/20"/><div className={wrap}><Reveal className="mb-10"><Label number="04">Our Residences</Label><h2 className={heading}>Your home. <span className="italic text-[#777C4C]">Your rhythm.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#62654F]">Choose a studio or one-bedroom layout that complements your lifestyle.</p></Reveal><div className="grid gap-5 md:grid-cols-2">{residences.map((r,i)=><Reveal key={r.number} delay={i*0.12} className="h-full"><article className="group relative flex h-full flex-col overflow-hidden rounded-tr-[65px] border border-[#DADBCD] bg-[#F9F7F2] p-7 sm:p-10"><Grill className="absolute -right-10 -top-10 w-52 text-[#777C4C]/15"/><span className="relative text-xs uppercase tracking-widest text-[#777C4C]">Residence {r.number}</span><h3 className="relative mt-8 font-display text-4xl tracking-tight sm:text-5xl">{r.title}</h3><p className="relative mb-8 mt-4 text-sm leading-7 text-[#62654F]">{r.description}</p><div className="relative mt-auto grid grid-cols-3 gap-3 border-y border-[#DADBCD] py-5">{[{Icon:BedDouble,value:r.beds==="Studio"?"Studio":`${r.beds} Bed`},{Icon:Bath,value:`${r.baths} Bath`},{Icon:Maximize2,value:`${r.area} sq ft`}].map(({Icon,value})=><div key={value}><Icon size={21} className="mb-3 text-[#777C4C]"/><p className="text-sm">{value}</p></div>)}</div><Link to="/contact" className="relative mt-6 flex items-center justify-between text-sm font-medium text-[#505728]">Inquire About This Home <ArrowUpRight size={22}/></Link></article></Reveal>)}</div></div></section>}
function CommunityAmenities(){return <section className="bg-[#F9F7F2] py-20 lg:py-28"><div className={wrap}><Reveal className="mb-12"><Label number="05">Community Amenities</Label><h2 className={heading}>The little things <span className="block italic text-[#777C4C]">make a difference.</span></h2></Reveal><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{amenities.map(({icon:Icon,title,description},i)=><Reveal key={title} delay={(i%3)*0.08} className="h-full"><Link to="/amenities" className={`group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-bl-[45px] border border-[#DADBCD] p-7 transition-colors hover:bg-[#DADBCD] ${i%2===0?"bg-[#E9E8D9]":"bg-white"}`}><Grill className="absolute -right-12 -top-12 w-40 text-[#777C4C]/15"/><div className="relative flex justify-between"><Icon size={30} strokeWidth={1.4} className="text-[#505728]"/><span className="text-xs text-[#777C4C]">0{i+1}</span></div><h3 className="relative mt-7 font-display text-2xl">{title}</h3><p className="relative mt-3 text-sm leading-6 text-[#62654F]">{description}</p><ArrowUpRight size={19} className="relative mt-auto self-end text-[#505728] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></Link></Reveal>)}</div><div className="mt-8"><Button to="/amenities">Explore All Amenities</Button></div></div></section>}
function Location(){const items=[{Icon:MapPin,label:"Visit us",value:PROPERTY.address,href:MAP_URL,external:true},{Icon:Phone,label:"Call us",value:PROPERTY.phone,href:`tel:${PROPERTY.phoneRaw}`},{Icon:Mail,label:"Email us",value:PROPERTY.email,href:`mailto:${PROPERTY.email}`}];return <section className="bg-[#E9E8D9] py-20 lg:py-28"><div className={`${wrap} grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]`}><Reveal><Label number="06">Our Location</Label><h2 className={heading}>At home in <span className="block italic text-[#777C4C]">Los Angeles.</span></h2><div className="my-8 divide-y divide-[#DADBCD] border-y border-[#DADBCD]">{items.map(({Icon,label,value,href,external})=><a key={label} href={href} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined} className="group flex items-center gap-4 py-5"><Icon size={20} className="shrink-0 text-[#505728]"/><div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-widest text-[#777C4C]">{label}</p><p className="mt-1 break-words text-sm">{value}</p></div><ArrowUpRight size={16} className="shrink-0 text-[#505728]"/></a>)}</div><Button to="/neighborhood">Explore the Neighborhood</Button></Reveal><Reveal className="overflow-hidden rounded-tr-[80px] border border-[#DADBCD] bg-white"><iframe title="Studio Pointe Apartments Location" src="https://maps.google.com/maps?q=915+N+Wilton+Pl,+Los+Angeles,+CA+90038&t=&z=16&ie=UTF8&iwloc=&output=embed" className="h-[350px] w-full border-0 lg:h-[510px]" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade"/><a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-6 text-sm text-[#505728]">Get Directions <ArrowUpRight size={18}/></a></Reveal></div></section>}
export default function About(){useEffect(()=>{window.scrollTo({top:0,behavior:"instant"});},[]);return <main className="bg-[#F9F7F2] text-[#292D1B]"><AboutHero/><Introduction/><ApartmentFeatures/><Residences/><CommunityAmenities/><Location/></main>}

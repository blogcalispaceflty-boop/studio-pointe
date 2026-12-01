import React, { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Trees,
  GraduationCap,
  TrainFront,
  UtensilsCrossed,
  HeartPulse,
  ShoppingBag,
  Plane,
  House,
  LayoutGrid,
  Footprints,
  Bike,
  Car,
  Volume2,
  BookOpen,
  Coffee,
  Building2,
  Shield,
  Award,
} from "lucide-react";

import heroMapImage from "../../images/map.webp";
import flower from "../../video/flower.mp4";

const PROPERTY_NAME = "Studio Pointe Apartments";
const PROPERTY_ADDRESS = "915 N Wilton Pl, Los Angeles, CA 90038";
const HOME_COORDS = [34.08745, -118.31445];
const TILE_URL =
  import.meta.env.VITE_MAP_TILE_URL ||
  "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION =
  import.meta.env.VITE_MAP_TILE_ATTRIBUTION ||
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
const EASE = [0.22, 1, 0.36, 1];

// ========================================================
// CATEGORIES FOR MAP FILTERING
// ========================================================
const categories = [
  { id: "all", label: "All Destinations", icon: LayoutGrid },
  { id: "culture", label: "Culture & Dining", icon: UtensilsCrossed },
  { id: "shopping", label: "Shopping Centers", icon: ShoppingBag },
  { id: "parks", label: "Parks & Recreation", icon: Trees },
  { id: "transit", label: "Subway & Transit", icon: TrainFront },
  { id: "education", label: "Schools & Colleges", icon: GraduationCap },
  { id: "healthcare", label: "Hospitals", icon: HeartPulse },
  { id: "military", label: "Military Bases", icon: Shield },
  { id: "airports", label: "Airports", icon: Plane },
];

// ========================================================
// CURATED DESTINATIONS (with real-world distances & times)
// ========================================================
const destinations = [
  // Culture, Attractions & Cafes
  {
    id: "sunset-blvd",
    category: "culture",
    name: "Sunset Boulevard & Studio Strip",
    address: "Sunset Blvd & Wilton Pl, Los Angeles, CA 90028",
    description: "Legendary entertainment boulevard lined with historic production studios, indie cafes, and vibrant venues.",
    dist: "0.4 mi",
    drive: "2 mins",
    walk: "6 mins",
    coords: [34.0978, -118.3145],
    badge: "Iconic Corridor",
  },
  {
    id: "runyon",
    category: "parks",
    name: "Runyon Canyon Park",
    address: "2000 N Fuller Ave, Los Angeles, CA 90046",
    description: "Famed 160-acre park offering panoramic 360-degree hiking trails, dog-friendly loops, and sweeping views of DTLA and the Hollywood Sign.",
    dist: "2.6 mi",
    drive: "9 mins",
    walk: "45 mins",
    coords: [34.1128, -118.3514],
    badge: "Scenic Trails",
  },
  {
    id: "book-soup",
    category: "culture",
    name: "Book Soup & Independent Bookstores",
    address: "8818 Sunset Blvd, West Hollywood, CA 90069",
    description: "Iconic bohemian bookseller with floor-to-ceiling shelves, author readings, and rare art editions, emblematic of LA's literary culture.",
    dist: "4.2 mi",
    drive: "14 mins",
    walk: "N/A",
    coords: [34.0915, -118.3842],
    badge: "Literary Hub",
  },
  {
    id: "skylight",
    category: "culture",
    name: "Skylight Books & Artisan Cafes",
    address: "1818 N Vermont Ave, Los Angeles, CA 90027",
    description: "Beloved neighborhood bookstore surrounded by independent coffee roasters, vinyl shops, and outdoor bistros in Los Feliz.",
    dist: "1.8 mi",
    drive: "6 mins",
    walk: "32 mins",
    coords: [34.1042, -118.2917],
    badge: "Arts & Culture",
  },

  // Shopping Centers
  {
    id: "target-sunset",
    category: "shopping",
    name: "Sunset Gower Plaza & Target",
    address: "5500 Sunset Blvd, Los Angeles, CA 90028",
    description: "Convenient urban shopping center with modern Target, pharmacy, grocery essentials, and neighborhood eateries.",
    dist: "0.6 mi",
    drive: "3 mins",
    walk: "12 mins",
    coords: [34.0981, -118.3242],
    badge: "Groceries & Retail",
  },
  {
    id: "ovation-hollywood",
    category: "shopping",
    name: "Ovation Hollywood (Hollywood & Highland)",
    address: "6801 Hollywood Blvd, Hollywood, CA 90028",
    description: "Premier open-air entertainment and lifestyle complex adjacent to the TCL Chinese Theatre and Dolby Theatre.",
    dist: "1.8 mi",
    drive: "6 mins",
    walk: "30 mins",
    coords: [34.1022, -118.3405],
    badge: "Entertainment & Retail",
  },
  {
    id: "melrose",
    category: "shopping",
    name: "Melrose Avenue Boutique District",
    address: "Melrose Ave & N Wilton Pl, Los Angeles, CA 90038",
    description: "World-renowned fashion avenue known for independent designer boutiques, vintage thrifting, art galleries, and hip cafes.",
    dist: "1.4 mi",
    drive: "5 mins",
    walk: "22 mins",
    coords: [34.0837, -118.3312],
    badge: "Boutique Shopping",
  },
  {
    id: "the-grove",
    category: "shopping",
    name: "The Grove & Original Farmers Market",
    address: "189 The Grove Dr, Los Angeles, CA 90036",
    description: "Iconic upscale outdoor shopping and dining destination featuring Nordstrom, flagship retailers, cinema, and historic international food stalls.",
    dist: "3.4 mi",
    drive: "12 mins",
    walk: "N/A",
    coords: [34.0722, -118.3581],
    badge: "Lifestyle Center",
  },

  // Parks & Nature
  {
    id: "lemon-grove",
    category: "parks",
    name: "Lemon Grove Park & Recreation Center",
    address: "4959 Lemon Grove Ave, Los Angeles, CA 90029",
    description: "Close-in community park featuring grassy recreation grounds, baseball diamond, children's play area, and basketball courts.",
    dist: "0.6 mi",
    drive: "2 mins",
    walk: "11 mins",
    coords: [34.0858, -118.3052],
    badge: "Local Park",
  },
  {
    id: "barnsdall",
    category: "parks",
    name: "Barnsdall Art Park & Hollyhock House",
    address: "4800 Hollywood Blvd, Los Angeles, CA 90027",
    description: "Historic olive-grove hilltop park featuring Frank Lloyd Wright's UNESCO-listed Hollyhock House, LA Municipal Art Gallery, and skyline sunsets.",
    dist: "1.7 mi",
    drive: "6 mins",
    walk: "28 mins",
    coords: [34.1015, -118.2941],
    badge: "Art & Skyline Park",
  },
  {
    id: "griffith-park",
    category: "parks",
    name: "Griffith Park, Observatory & Trails",
    address: "4730 Crystal Springs Dr, Los Angeles, CA 90027",
    description: "One of the largest urban wilderness parks in North America (4,210 acres) featuring hiking trails, the Greek Theatre, and the Griffith Observatory.",
    dist: "3.2 mi",
    drive: "10 mins",
    walk: "N/A",
    coords: [34.1184, -118.3004],
    badge: "Urban Wilderness",
  },

  // Subway & Public Transit
  {
    id: "metro-western",
    category: "transit",
    name: "Hollywood / Western Metro B Line (Red) Station",
    address: "5450 Hollywood Blvd, Los Angeles, CA 90027",
    description: "Rapid heavy-rail subway station providing direct underground transit to Downtown LA (Union Station) in 14 minutes and North Hollywood in 12 minutes.",
    dist: "0.8 mi",
    drive: "3 mins",
    walk: "15 mins",
    coords: [34.1016, -118.3090],
    badge: "Direct Subway",
  },
  {
    id: "metro-vine",
    category: "transit",
    name: "Hollywood / Vine Metro B Line Station",
    address: "6250 Hollywood Blvd, Los Angeles, CA 90028",
    description: "Centrally located subway portal in the Hollywood core connecting directly to Pantages Theatre, W Hotel, and express regional commuter lines.",
    dist: "1.1 mi",
    drive: "4 mins",
    walk: "20 mins",
    coords: [34.1017, -118.3268],
    badge: "Metro Station",
  },
  {
    id: "metro-vermont-sunset",
    category: "transit",
    name: "Vermont / Sunset Metro B Line Station",
    address: "1500 N Vermont Ave, Los Angeles, CA 90027",
    description: "Connecting directly to the Hollywood/Los Feliz medical campuses, Kaiser Permanente, and Barnsdall Art Park.",
    dist: "1.5 mi",
    drive: "5 mins",
    walk: "26 mins",
    coords: [34.0982, -118.2917],
    badge: "Medical / Rail Hub",
  },
  {
    id: "union-station",
    category: "transit",
    name: "LA Union Station (Metrolink & Amtrak)",
    address: "800 N Alameda St, Los Angeles, CA 90012",
    description: "Southern California's primary transportation hub connecting Metrolink commuter rail lines, Amtrak Pacific Surfliner, and regional express coaches.",
    dist: "5.5 mi",
    drive: "16 mins",
    walk: "N/A (18 min via Subway)",
    coords: [34.0562, -118.2365],
    badge: "Commuter Rail Hub",
  },

  // Education Opportunities (Colleges & Schools)
  {
    id: "emerson-college",
    category: "education",
    name: "Emerson College Los Angeles",
    address: "5960 Sunset Blvd, Los Angeles, CA 90028",
    description: "Award-winning architectural campus focused on media, television, communication, and digital cinema studies.",
    dist: "0.8 mi",
    drive: "4 mins",
    walk: "15 mins",
    coords: [34.0980, -118.3195],
    badge: "Higher Education",
  },
  {
    id: "la-film-school",
    category: "education",
    name: "The Los Angeles Film School",
    address: "6363 Sunset Blvd, Hollywood, CA 90028",
    description: "Prominent entertainment arts college offering degrees in film production, animation, audio engineering, and music production.",
    dist: "1.2 mi",
    drive: "5 mins",
    walk: "22 mins",
    coords: [34.0978, -118.3283],
    badge: "Media Arts College",
  },
  {
    id: "lacc",
    category: "education",
    name: "Los Angeles City College (LACC)",
    address: "855 N Vermont Ave, Los Angeles, CA 90029",
    description: "Accredited public college offering comprehensive associate degrees, STEM certifications, transfer curriculums, and vocational academies.",
    dist: "1.3 mi",
    drive: "5 mins",
    walk: "25 mins",
    coords: [34.0878, -118.2932],
    badge: "Public College",
  },
  {
    id: "santa-monica-charter",
    category: "education",
    name: "Santa Monica Blvd Community Charter School",
    address: "1022 N Van Ness Ave, Los Angeles, CA 90038",
    description: "High-performing public charter elementary serving grades K-6 with bilingual Spanish immersion and rigorous enrichment programs.",
    dist: "0.2 mi",
    drive: "1 min",
    walk: "4 mins",
    coords: [34.0905, -118.3168],
    badge: "GreatSchools: 7/10",
  },
  {
    id: "le-conte-middle",
    category: "education",
    name: "Joseph Le Conte Middle School",
    address: "1316 N Bronson Ave, Los Angeles, CA 90028",
    description: "Public middle school (Grades 6-8) with dedicated STEM and humanities magnet tracks.",
    dist: "0.5 mi",
    drive: "2 mins",
    walk: "10 mins",
    coords: [34.0924, -118.3235],
    badge: "GreatSchools: 5/10",
  },
  {
    id: "bernstein-high",
    category: "education",
    name: "Helen Bernstein High & STEM Academy",
    address: "1309 N Wilton Pl, Hollywood, CA 90028",
    description: "Comprehensive public high school campus (Grades 9-12) featuring specialized STEM Academy and Media & Design Magnet programs.",
    dist: "0.6 mi",
    drive: "2 mins",
    walk: "12 mins",
    coords: [34.0950, -118.3230],
    badge: "GreatSchools: 6/10",
  },

  // Healthcare
  {
    id: "so-cal-hospital",
    category: "healthcare",
    name: "Southern California Hospital at Hollywood",
    address: "6245 De Longpre Ave, Los Angeles, CA 90028",
    description: "Full-service general acute care medical facility with 24/7 urgent and inpatient medical services.",
    dist: "0.9 mi",
    drive: "3 mins",
    walk: "16 mins",
    coords: [34.0998, -118.3262],
    badge: "Acute Care",
  },
  {
    id: "kaiser-sunset",
    category: "healthcare",
    name: "Kaiser Permanente Los Angeles Medical Center",
    address: "4867 Sunset Blvd, Los Angeles, CA 90027",
    description: "Major regional tertiary hospital and trauma center with extensive specialty care, surgical wings, and pharmacy services.",
    dist: "1.6 mi",
    drive: "5 mins",
    walk: "26 mins",
    coords: [34.1004, -118.2926],
    badge: "Major Medical Center",
  },
  {
    id: "chla",
    category: "healthcare",
    name: "Children's Hospital Los Angeles (CHLA)",
    address: "4650 Sunset Blvd, Los Angeles, CA 90027",
    description: "Top-ranked pediatric medical research institution and premier pediatric referral center in the Western United States.",
    dist: "1.8 mi",
    drive: "6 mins",
    walk: "30 mins",
    coords: [34.0988, -118.2895],
    badge: "Pediatric Center",
  },

  // Military Bases & Defense Facilities
  {
    id: "la-afb",
    category: "military",
    name: "Los Angeles Air Force Base (Space Systems Command)",
    address: "483 N Aviation Blvd, El Segundo, CA 90245",
    description: "Headquarters of the U.S. Space Force Space Systems Command (SSC), overseeing national defense satellite and missile tracking architectures.",
    dist: "18.2 mi",
    drive: "32-45 mins",
    walk: "N/A",
    coords: [33.9175, -118.3789],
    badge: "Space Force HQ",
  },
  {
    id: "los-alamitos",
    category: "military",
    name: "Joint Forces Training Base Los Alamitos",
    address: "11200 Lexington Dr, Los Alamitos, CA 90720",
    description: "Active California National Guard and military airfield facility supporting disaster response, reserve aviation, and regional training exercises.",
    dist: "31.5 mi",
    drive: "45-60 mins",
    walk: "N/A",
    coords: [33.7915, -118.0528],
    badge: "National Guard Base",
  },
  {
    id: "seal-beach",
    category: "military",
    name: "Naval Weapons Station Seal Beach",
    address: "800 Seal Beach Blvd, Seal Beach, CA 90740",
    description: "Primary U.S. Navy Pacific Fleet weapons handling, ordnance staging, and naval storage installation.",
    dist: "36.0 mi",
    drive: "50-65 mins",
    walk: "N/A",
    coords: [33.7547, -118.0831],
    badge: "U.S. Navy Installation",
  },

  // Regional Airports
  {
    id: "bur-airport",
    category: "airports",
    name: "Hollywood Burbank Airport (BUR)",
    address: "2627 N Hollywood Way, Burbank, CA 91505",
    description: "The most convenient regional commercial passenger airport for Hollywood residents with fast security lines and direct rail connections.",
    dist: "11.5 mi",
    drive: "20-30 mins",
    walk: "N/A",
    coords: [34.1983, -118.3574],
    badge: "20-30 min drive",
  },
  {
    id: "lax-airport",
    category: "airports",
    name: "Los Angeles International Airport (LAX)",
    address: "1 World Way, Los Angeles, CA 90045",
    description: "World-class international air hub serving non-stop domestic and global flights across all major passenger carriers.",
    dist: "14.8 mi",
    drive: "35-50 mins",
    walk: "N/A",
    coords: [33.9416, -118.4085],
    badge: "35-50 min drive",
  },
  {
    id: "long-beach-airport",
    category: "airports",
    name: "Long Beach Airport (LGB)",
    address: "4100 Donald Douglas Dr, Long Beach, CA 90808",
    description: "Relaxed open-air terminal offering straightforward domestic routes with minimal congestion.",
    dist: "28.5 mi",
    drive: "42-55 mins",
    walk: "N/A",
    coords: [33.8177, -118.1516],
    badge: "42-55 min drive",
  },
];

// Helper functions for map
function markerIcon(label, isHome = false) {
  return L.divIcon({
    className: "",
    html: `<span style="display:flex;width:${isHome ? 42 : 34}px;height:${isHome ? 42 : 34}px;align-items:center;justify-content:center;border:3px solid #FFFFFF;border-radius:50%;background:${isHome ? "var(--color-[#505728], #505728)" : "var(--color-[#777C4C], #777C4C)"};color:#FFFFFF;font-weight:700;box-shadow:0 3px 10px rgba(0,0,0,0.3);font-size:${isHome ? 16 : 13}px">${label}</span>`,
    iconSize: isHome ? [42, 42] : [34, 34],
    iconAnchor: isHome ? [21, 21] : [17, 17],
    popupAnchor: [0, -20],
  });
}

function directionsUrl(address, from = HOME_COORDS, to) {
  if (to && from) {
    return `https://www.google.com/maps/dir/?api=1&origin=${from[0]},${from[1]}&destination=${to[0]},${to[1]}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export default function Neighborhood() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const mapElementRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const markersRef = useRef({});
  const reducedMotion = useReducedMotion();

  // Filter destinations
  const visibleDestinations = useMemo(() => {
    if (activeCategory === "all") return destinations;
    return destinations.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const selectedPlace = useMemo(() => {
    return destinations.find((d) => d.id === selectedPlaceId);
  }, [selectedPlaceId]);

  // Initialize Map
  useEffect(() => {
    if (!mapElementRef.current || mapInstanceRef.current) return;

    try {
      const map = L.map(mapElementRef.current, {
        scrollWheelZoom: false,
      }).setView(HOME_COORDS, 14);

      mapInstanceRef.current = map;

      L.tileLayer(TILE_URL, {
        attribution: TILE_ATTRIBUTION,
        maxZoom: 19,
      }).addTo(map);

      // Add Home marker
      L.marker(HOME_COORDS, {
        icon: markerIcon("⌂", true),
        zIndexOffset: 1000,
        title: PROPERTY_NAME,
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:Inter,sans-serif;padding:4px"><strong style="color:#505728">${PROPERTY_NAME}</strong><p style="margin:4px 0 0;font-size:11px;color:#62654F">${PROPERTY_ADDRESS}</p></div>`
        )
        .openPopup();

      layerGroupRef.current = L.layerGroup().addTo(map);
      setMapReady(true);
    } catch (e) {
      console.error("Map initialization failed", e);
    }

    return () => {
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
      markersRef.current = {};
    };
  }, []);

  // Update map pins when visibleDestinations change
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current || !layerGroupRef.current) return;

    const layer = layerGroupRef.current;
    layer.clearLayers();
    markersRef.current = {};

    const bounds = L.latLngBounds([HOME_COORDS]);

    visibleDestinations.forEach((place, index) => {
      if (!place.coords) return;
      bounds.extend(place.coords);

      const marker = L.marker(place.coords, {
        icon: markerIcon(index + 1),
        title: place.name,
      }).addTo(layer);

      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;padding:4px"><strong style="color:#505728">${place.name}</strong><p style="margin:4px 0 0;font-size:11px;color:#62654F">${place.address}</p><p style="margin:6px 0 0;font-size:11px;font-weight:600;color:#777C4C">Distance: ${place.dist} · Drive: ${place.drive}</p></div>`
      );

      marker.on("click", () => {
        setSelectedPlaceId(place.id);
      });

      markersRef.current[place.id] = marker;
    });

    if (Object.keys(markersRef.current).length > 0) {
      mapInstanceRef.current.fitBounds(bounds, {
        padding: [45, 45],
        maxZoom: 15,
      });
    } else {
      mapInstanceRef.current.setView(HOME_COORDS, 14);
    }
  }, [visibleDestinations, mapReady]);

  function focusOnPlace(place) {
    setSelectedPlaceId(place.id);
    if (place.coords && mapInstanceRef.current) {
      mapInstanceRef.current.setView(place.coords, 15, {
        animate: !reducedMotion,
      });
      markersRef.current[place.id]?.openPopup();
    }
    document
      .getElementById("neighborhood-map")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  return (
    <main className="min-h-screen bg-[#F9F7F2] text-[#292D1B] motion-reduce:[&_*]:!transition-none">
      {/* ========================================================
          1. EDITORIAL HERO SECTION
      ======================================================== */}
      <section className="relative isolate overflow-hidden bg-[#F9F7F2] px-5 pb-16 pt-28 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        {!reducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute -left-12 top-0 z-0 h-[240px] w-[270px] overflow-hidden opacity-55 mix-blend-multiply sm:h-[350px] sm:w-[400px] lg:h-[460px] lg:w-[510px]"
            style={{maskImage: "radial-gradient(ellipse at 10% 20%, black 0%, black 30%, transparent 78%)", WebkitMaskImage: "radial-gradient(ellipse at 10% 20%, black 0%, black 30%, transparent 78%)"}}>
            <video src={flower} autoPlay muted loop playsInline preload="metadata" tabIndex={-1} className="h-full w-full object-cover object-left-top" />
          </div>
        )}
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADBCD] pb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#505728]">
            <span>Studio Pointe / Neighborhood</span><span>90038 · Los Angeles, CA</span>
          </div>
          <div className="grid items-center gap-12 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
            <motion.div initial={reducedMotion ? false : {opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:reducedMotion?0:0.9,ease:EASE}} className="lg:col-span-6">
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#505728]"><span className="h-px w-10 bg-[#777C4C]"/> Discover your surroundings</p>
              <h1 className="font-display text-[clamp(3rem,7vw,7rem)] font-normal leading-[0.94] tracking-[-0.055em] text-[#292D1B]">Hollywood.<span className="mt-2 block italic text-[#777C4C]">Closer to everything.</span></h1>
              <p className="mt-7 max-w-xl text-sm leading-8 text-[#62654F] sm:text-base">Discover life at Studio Pointe Apartments on North Wilton Place. Explore the culture of Hollywood, independent cafés, Sunset Boulevard and scenic outdoor spaces around your home.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#neighborhood-map" className="inline-flex items-center gap-3 rounded-full bg-[#505728] px-6 py-4 text-sm text-white transition hover:bg-[#363D1D]">Explore the area <ArrowDownRight size={18}/></a>
                <Link to="/contact" className="inline-flex items-center gap-2 border-b border-[#777C4C] py-3 text-sm text-[#505728]">Schedule a Tour <ArrowUpRight size={16}/></Link>
              </div>
            </motion.div>
            <motion.div initial={reducedMotion?false:{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:reducedMotion?0:1,ease:EASE}} className="relative min-w-0 lg:col-span-6">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-tr-[100px] border border-[#777C4C]/50"/>
              <div className="relative overflow-hidden rounded-tr-[90px] bg-[#E9E8D9] sm:rounded-tr-[150px]">
                <img src={heroMapImage} alt="Studio Pointe neighborhood map" fetchPriority="high" className="h-[340px] w-full object-cover sm:h-[470px] lg:h-[550px]"/>
                <div className="absolute inset-x-4 bottom-4 bg-[#F9F7F2]/95 p-5 backdrop-blur-sm sm:inset-x-6 sm:bottom-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#777C4C]">Hollywood Studio District</p>
                  <h2 className="mt-2 font-display text-2xl text-[#292D1B] sm:text-3xl">915 N Wilton Place</h2>
                  <p className="mt-1 text-xs text-[#62654F]">Los Angeles, California</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="grid grid-cols-2 gap-px border border-[#DADBCD] bg-[#DADBCD] sm:grid-cols-4">
            {[{icon:Footprints,value:92,label:"Walk Score"},{icon:TrainFront,value:65,label:"Transit Score"},{icon:Bike,value:78,label:"Bike Score"},{icon:Car,value:88,label:"Drivability"}].map(({icon:Icon,value,label})=>(
              <div key={label} className="bg-[#F9F7F2] p-5 sm:p-7"><Icon size={21} strokeWidth={1.4} className="text-[#777C4C]"/><p className="mt-3 font-display text-4xl text-[#505728] sm:text-5xl">{value}<span className="ml-1 text-xs">/100</span></p><p className="mt-2 text-xs text-[#62654F]">{label}</p></div>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#62654F]">Scores and travel estimates are supplied reference values, not live measurements.</p>
        </div>
      </section>

      {/* ========================================================
          2. NEIGHBORHOOD INSIGHTS (Cultural Significance & Hollywood)
      ======================================================== */}
      <section className="border-t border-[#DADBCD] bg-[#F9F7F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-[#777C4C]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
                  01 / Neighborhood Insights
                </span>
              </div>
              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[1.04] tracking-tight text-[#292D1B]">
                Hollywood's Culture,
                <span className="block italic text-[#777C4C]">
                  At Your Doorstep.
                </span>
              </h2>
              <p className="mt-5 text-sm leading-8 text-[#62654F]">
                Living at Studio Pointe Apartments places you at the intersection of Hollywood's rich cinematic history and modern urban culture. From legendary studios like Sunset Gower and Paramount Pictures down the street to historic avenues where cinema was born, this neighborhood pulses with creative momentum.
              </p>

              <div className="mt-6 space-y-3.5 border-t border-[#DADBCD]/60 pt-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E8D9] text-[#292D1B]">
                    <Coffee size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292D1B]">
                      Artisan Cafes & Independent Eateries
                    </h4>
                    <p className="mt-0.5 text-xs leading-5 text-[#62654F]">
                      Step out to local pour-over coffee roasters, plant-forward brunch bistros, and iconic neighborhood dining along Wilton, Santa Monica, and Sunset.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E8D9] text-[#292D1B]">
                    <BookOpen size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292D1B]">
                      Bookstores & Independent Shops
                    </h4>
                    <p className="mt-0.5 text-xs leading-5 text-[#62654F]">
                      Browse storied independent bookstores like Book Soup, Skylight Books, and unique vintage boutiques in the nearby Melrose design district.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9E8D9] text-[#292D1B]">
                    <Trees size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#292D1B]">
                      Proximity to Sunset Blvd & Runyon Canyon
                    </h4>
                    <p className="mt-0.5 text-xs leading-5 text-[#62654F]">
                      Sunset Boulevard is just a 6-minute stroll north, while the iconic ridgeline trails of Runyon Canyon Park are only a quick 9-minute drive away.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="group rounded-tr-[22px] border border-[#DADBCD] bg-[#F0EFE6]/60 p-6 transition-all duration-300 hover:border-[#777C4C] hover:shadow-sm">
                <span className="rounded-full bg-[#777C4C]/20 px-3 py-1 text-[10px] font-bold text-[#292D1B]">
                  Proximity: 0.4 Miles · 6 Min Walk
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#292D1B]">
                  Sunset Boulevard
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#62654F]">
                  The legendary boulevard is practically around the corner. Walk to soundstages, live entertainment, dining, and convenient retail plazas without needing a car.
                </p>
              </div>

              <div className="group rounded-tr-[22px] border border-[#DADBCD] bg-[#F0EFE6]/60 p-6 transition-all duration-300 hover:border-[#777C4C] hover:shadow-sm">
                <span className="rounded-full bg-[#777C4C]/20 px-3 py-1 text-[10px] font-bold text-[#292D1B]">
                  Proximity: 2.6 Miles · 9 Min Drive
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#292D1B]">
                  Runyon Canyon Trails
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#62654F]">
                  Escape into 160 acres of nature with invigorating hill climbs and sweeping panoramic views from Downtown Los Angeles to Santa Monica and the Pacific.
                </p>
              </div>

              <div className="group rounded-tr-[22px] border border-[#DADBCD] bg-[#F0EFE6]/60 p-6 transition-all duration-300 hover:border-[#777C4C] hover:shadow-sm">
                <span className="rounded-full bg-[#777C4C]/20 px-3 py-1 text-[10px] font-bold text-[#292D1B]">
                  Walk Score: 92 / 100
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#292D1B]">
                  Walker's Paradise
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#62654F]">
                  Ranked a "Walker's Paradise" where daily errands—grocery runs, pharmacy pick-ups, coffee stops, and banking—do not require a personal vehicle.
                </p>
              </div>

              <div className="group rounded-tr-[22px] border border-[#DADBCD] bg-[#F0EFE6]/60 p-6 transition-all duration-300 hover:border-[#777C4C] hover:shadow-sm">
                <span className="rounded-full bg-[#777C4C]/20 px-3 py-1 text-[10px] font-bold text-[#292D1B]">
                  Cultural Scene
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#292D1B]">
                  Studios & Entertainment
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#62654F]">
                  Surrounded by world-renowned institutions like Paramount Pictures, Sunset Gower Studios, Emerson College LA, and local neighborhood creative houses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. WALKABILITY & ACCESSIBILITY (Scores & Explanations)
      ======================================================== */}
      <section className="bg-[#E9E8D9]/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-14 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
              02 / Accessibility Evaluation
            </span>
            <h2 className="mt-3 font-display text-[clamp(2.4rem,4.5vw,4.5rem)] tracking-tight">
              Walkability, Transit, & Commute Scores
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#62654F]">
              Detailed insight into what these scores mean for prospective residents at Studio Pointe Apartments.
            </p>
          </div>

          {/* 4 SCORECARDS */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Walk Score */}
            <div className="flex flex-col justify-between rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-tr-[22px] bg-[#E9E8D9] text-[#292D1B]">
                    <Footprints size={24} />
                  </span>
                  <span className="font-display text-4xl font-bold text-[#292D1B]">
                    92<span className="text-sm font-normal text-[#62654F]">/100</span>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#292D1B]">
                  Walk Score
                </h3>
                <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                  Walker's Paradise
                </span>
                <p className="mt-3 text-xs leading-6 text-[#62654F]">
                  <strong>What this means:</strong> Daily errands do not require a car. Supermarkets, artisan cafes, pharmacies, and dining options are all within 5–10 minutes on foot.
                </p>
              </div>
              <div className="mt-6 border-t border-[#DADBCD]/60 pt-4 text-[11px] text-[#62654F]">
                Errands On Foot: <strong>Optimal</strong>
              </div>
            </div>

            {/* Transit Score */}
            <div className="flex flex-col justify-between rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-tr-[22px] bg-[#E9E8D9] text-[#292D1B]">
                    <TrainFront size={24} />
                  </span>
                  <span className="font-display text-4xl font-bold text-[#292D1B]">
                    65<span className="text-sm font-normal text-[#62654F]">/100</span>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#292D1B]">
                  Transit Score
                </h3>
                <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800">
                  Good Transit
                </span>
                <p className="mt-3 text-xs leading-6 text-[#62654F]">
                  <strong>What this means:</strong> Many nearby public transportation options. Rapid Metro bus lines and the Metro B Line (Red) subway station connect directly across LA.
                </p>
              </div>
              <div className="mt-6 border-t border-[#DADBCD]/60 pt-4 text-[11px] text-[#62654F]">
                Nearest Subway: <strong>0.8 miles away</strong>
              </div>
            </div>

            {/* Bike Score */}
            <div className="flex flex-col justify-between rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-tr-[22px] bg-[#E9E8D9] text-[#292D1B]">
                    <Bike size={24} />
                  </span>
                  <span className="font-display text-4xl font-bold text-[#292D1B]">
                    78<span className="text-sm font-normal text-[#62654F]">/100</span>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#292D1B]">
                  Bike Score
                </h3>
                <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                  Very Bikeable
                </span>
                <p className="mt-3 text-xs leading-6 text-[#62654F]">
                  <strong>What this means:</strong> Biking is convenient for most errands and commutes. Relatively flat terrain with dedicated cycling corridors along Fountain and Santa Monica.
                </p>
              </div>
              <div className="mt-6 border-t border-[#DADBCD]/60 pt-4 text-[11px] text-[#62654F]">
                Terrain: <strong>Flat with Bike Lanes</strong>
              </div>
            </div>

            {/* Drivability / Regional Connectivity */}
            <div className="flex flex-col justify-between rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-tr-[22px] bg-[#E9E8D9] text-[#292D1B]">
                    <Car size={24} />
                  </span>
                  <span className="font-display text-4xl font-bold text-[#292D1B]">
                    88<span className="text-sm font-normal text-[#62654F]">/100</span>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#292D1B]">
                  Drivability & Access
                </h3>
                <span className="inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-bold text-purple-800">
                  High Connectivity
                </span>
                <p className="mt-3 text-xs leading-6 text-[#62654F]">
                  <strong>What this means:</strong> Fast on-ramp access to the US-101 Hollywood Freeway (0.4 mi away), unlocking effortless drives to Downtown LA, Burbank, and the San Fernando Valley.
                </p>
              </div>
              <div className="mt-6 border-t border-[#DADBCD]/60 pt-4 text-[11px] text-[#62654F]">
                Freeway On-Ramp: <strong>0.4 miles away</strong>
              </div>
            </div>
          </div>

          {/* TRAFFIC & NOISE LEVEL SUMMARY */}
          <div className="mt-10 rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs sm:p-9">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <div className="flex items-center gap-2.5 text-[#777C4C]">
                  <Volume2 size={20} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Area Traffic & Noise Level Analysis
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#292D1B] sm:text-3xl">
                  Tranquil Wilton Place Residential Buffer
                </h3>
                <p className="mt-3 text-xs leading-7 text-[#62654F] sm:text-sm">
                  While central Hollywood is famous for bustling activity, <strong>915 N Wilton Place</strong> sits in a predominantly residential, tree-lined pocket positioned just far enough from Santa Monica Blvd and Sunset Blvd to enjoy a serene, quiet atmosphere. Traffic along North Wilton Place consists mostly of localized resident access rather than through-traffic, providing residents with peaceful evenings, restful nights, and a calm enclosed courtyard environment.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-tr-[22px] bg-[#E9E8D9]/70 p-5 md:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#292D1B]">Street Ambient Noise:</span>
                  <span className="font-semibold text-emerald-700">Moderate / Low</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#292D1B]">Residential Buffer:</span>
                  <span className="font-semibold text-emerald-700">Tree-Lined Corridor</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#292D1B]">Gated Courtyard:</span>
                  <span className="font-semibold text-emerald-700">Acoustic Shielding</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. INTERACTIVE LEAFLET MAP & DIRECTORY
      ======================================================== */}
      <section
        id="neighborhood-map"
        className="scroll-mt-20 border-y border-[#DADBCD] bg-[#F9F7F2] px-5 py-14 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
                03 / Interactive Map Explorer
              </span>
              <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,4.5rem)] tracking-tight">
                Locate Destinations Around Studio Pointe
              </h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-[#62654F] sm:text-sm">
              Use category filters to explore schools, colleges, subway hubs, shopping centers, parks, hospitals, and defense bases. Select any pin for details and Google Maps live directions.
            </p>
          </div>

          {/* CATEGORY FILTER BUTTONS */}
          <div className="flex flex-wrap gap-2 pb-6" role="group" aria-label="Filter destinations">
            {categories.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                aria-pressed={activeCategory === id}
                type="button"
                onClick={() => {
                  setActiveCategory(id);
                  setSelectedPlaceId(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all ${
                  activeCategory === id
                    ? "border-[#505728] bg-[#505728] text-white shadow-xs"
                    : "border-[#DADBCD] bg-[#F9F7F2] text-[#292D1B] hover:border-[#777C4C] hover:bg-white"
                }`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* MAP + SIDEBAR CONTAINER */}
          <div className="grid overflow-hidden rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white shadow-sm lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
            {/* LEAFLET MAP CANVAS */}
            <div className="relative isolate min-h-[380px] sm:min-h-[460px] lg:min-h-[650px]">
              <div
                ref={mapElementRef}
                className="absolute inset-0 z-0 h-full w-full"
                aria-label="Map centered on Studio Pointe Apartments, Los Angeles"
              />
            </div>

            {/* SIDEBAR LIST */}
            <div className="flex flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3 border-b border-[#DADBCD] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#505728] text-white">
                  <House size={20} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#292D1B]">
                    {PROPERTY_NAME}
                  </h3>
                  <p className="text-xs text-[#62654F]">
                    {PROPERTY_ADDRESS}
                  </p>
                </div>
              </div>

              {/* SELECTED PLACE DETAILS (if active) */}
              {selectedPlace && (
                <div className="mt-4 rounded-tr-[22px] border border-[#777C4C]/40 bg-[#F9F7F2] p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#777C4C]">
                      Selected Location
                    </span>
                    <span className="rounded-full bg-[#E9E8D9] px-2 py-0.5 text-[10px] font-bold text-[#292D1B]">
                      {selectedPlace.dist}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-xl font-semibold text-[#292D1B]">
                    {selectedPlace.name}
                  </h4>
                  <p className="mt-1 text-xs text-[#62654F]">
                    {selectedPlace.address}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#62654F]">
                    {selectedPlace.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#DADBCD]/60 pt-3">
                    <span className="text-xs font-semibold text-[#292D1B]">
                      Drive: {selectedPlace.drive} · Walk: {selectedPlace.walk}
                    </span>
                    <a
                      href={directionsUrl(selectedPlace.address, HOME_COORDS, selectedPlace.coords)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777C4C] hover:underline"
                    >
                      <span>Directions</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              )}

              {/* LIST OF DESTINATIONS */}
              <div className="mt-4 max-h-[420px] overflow-y-auto pr-1">
                {visibleDestinations.map((place, idx) => (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => focusOnPlace(place)}
                    className={`flex w-full items-start gap-3 rounded-sm border-b border-[#DADBCD]/40 p-3 text-left transition-colors hover:bg-[#F9F7F2] ${
                      selectedPlaceId === place.id ? "bg-[#E9E8D9]/80" : ""
                    }`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#777C4C] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-[#292D1B]">
                          {place.name}
                        </span>
                        <span className="shrink-0 text-[11px] font-bold text-[#777C4C]">
                          {place.dist}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#62654F]">
                        Drive: {place.drive} {place.walk !== "N/A" && `· Walk: ${place.walk}`}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-auto border-t border-[#DADBCD]/80 pt-4 text-[11px] text-[#62654F]">
                Showing {visibleDestinations.length} points of interest. Dark pin marks Studio Pointe Apartments. Distances and travel times are approximate supplied estimates.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. EDUCATION OPPORTUNITIES (Schools & Colleges Table)
      ======================================================== */}
      <section className="bg-[#F9F7F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#777C4C]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
                04 / Educational Institutions
              </span>
            </div>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,4.5rem)] tracking-tight">
              Colleges, Universities & Nearby Schools
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#62654F]">
              Studio Pointe Apartments is surrounded by top-tier creative academies, community colleges, and assigned public and charter schools with supplied school ratings, which should be verified before publication.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* COLLEGES & HIGHER EDUCATION */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs lg:col-span-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#E9E8D9] text-[#292D1B]">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#292D1B]">
                    Colleges & Universities
                  </h3>
                  <p className="text-xs text-[#62654F]">
                    Renowned arts, film, media, and academic institutions
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: "Emerson College Los Angeles",
                    dist: "0.8 miles",
                    drive: "4 mins",
                    type: "Private Arts & Media College",
                    highlight: "Cutting-edge campus on Sunset Blvd",
                  },
                  {
                    name: "The Los Angeles Film School",
                    dist: "1.2 miles",
                    drive: "5 mins",
                    type: "Entertainment & Cinema Arts",
                    highlight: "Industry-standard sound stages",
                  },
                  {
                    name: "Los Angeles City College (LACC)",
                    dist: "1.3 miles",
                    drive: "5 mins",
                    type: "Accredited Public Community College",
                    highlight: "Associate degrees & university transfer",
                  },
                  {
                    name: "Musicians Institute (MI)",
                    dist: "1.8 miles",
                    drive: "7 mins",
                    type: "Contemporary Music College",
                    highlight: "Located on Hollywood Blvd",
                  },
                  {
                    name: "American Film Institute (AFI) Conservatory",
                    dist: "1.9 miles",
                    drive: "7 mins",
                    type: "Graduate Film Conservatory",
                    highlight: "Renowned cinematic fellowship",
                  },
                ].map((school) => (
                  <div
                    key={school.name}
                    className="flex flex-col justify-between gap-2 rounded-tr-[22px] border border-[#DADBCD]/70 bg-[#F0EFE6]/40 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-[#292D1B]">
                        {school.name}
                      </h4>
                      <p className="text-xs text-[#62654F]">{school.type} · {school.highlight}</p>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-[#E9E8D9] px-2.5 py-1 text-xs font-bold text-[#292D1B]">
                        {school.dist}
                      </span>
                      <p className="mt-1 text-[11px] text-[#62654F]">{school.drive} drive</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PUBLIC & PRIVATE SCHOOLS (WITH GREATSCHOOLS RATINGS) */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-7 shadow-xs lg:col-span-6">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#E9E8D9] text-[#292D1B]">
                  <Award size={22} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#292D1B]">
                    Public & Private K-12 Schools
                  </h3>
                  <p className="text-xs text-[#62654F]">
                    Neighborhood public schools with GreatSchools ratings
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    name: "Santa Monica Blvd Community Charter",
                    grades: "Grades K–6",
                    type: "Public Charter School",
                    dist: "0.2 miles",
                    rating: "7 / 10",
                    ratingColor: "bg-emerald-100 text-emerald-800",
                  },
                  {
                    name: "Joseph Le Conte Middle School",
                    grades: "Grades 6–8",
                    type: "Public Middle School",
                    dist: "0.5 miles",
                    rating: "5 / 10",
                    ratingColor: "bg-amber-100 text-amber-800",
                  },
                  {
                    name: "Helen Bernstein High School & STEM",
                    grades: "Grades 9–12",
                    type: "Public High School",
                    dist: "0.6 miles",
                    rating: "6 / 10",
                    ratingColor: "bg-blue-100 text-blue-800",
                  },
                  {
                    name: "Blessed Sacrament School",
                    grades: "Grades K–8",
                    type: "Private Catholic School",
                    dist: "1.2 miles",
                    rating: "A- / High",
                    ratingColor: "bg-purple-100 text-purple-800",
                  },
                  {
                    name: "Hollywood Schoolhouse",
                    grades: "Grades Pre-K–6",
                    type: "Independent Private Academy",
                    dist: "1.4 miles",
                    rating: "Top Rated",
                    ratingColor: "bg-emerald-100 text-emerald-800",
                  },
                ].map((school) => (
                  <div
                    key={school.name}
                    className="flex flex-col justify-between gap-2 rounded-tr-[22px] border border-[#DADBCD]/70 bg-[#F0EFE6]/40 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-[#292D1B]">
                          {school.name}
                        </h4>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${school.ratingColor}`}>
                          GreatSchools: {school.rating}
                        </span>
                      </div>
                      <p className="text-xs text-[#62654F]">
                        {school.grades} · {school.type}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="rounded-full bg-[#E9E8D9] px-2.5 py-1 text-xs font-bold text-[#292D1B]">
                        {school.dist}
                      </span>
                      <p className="mt-1 text-[11px] text-[#62654F]">Short stroll or drive</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. TRANSPORTATION OPTIONS (Subway, Commuter Rail, Airports)
      ======================================================== */}
      <section className="border-t border-[#DADBCD] bg-[#F9F7F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
              05 / Regional Transit & Mobility
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,4.5rem)] tracking-tight">
              Subway Stations, Commuter Rail & Airports
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#62654F]">
              Studio Pointe Apartments affords seamless mobility with close subway portals, rapid transit corridors, regional Metrolink commuter rail connections, and fast drives to major airports.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {/* Subway Stations */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-[#F0EFE6]/40 p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#505728] text-white">
                  <TrainFront size={22} />
                </span>
                <h3 className="font-display text-xl font-semibold text-[#292D1B]">
                  Subway Stations
                </h3>
              </div>
              <p className="text-xs text-[#62654F]">
                Nearby Metro B Line (Red) heavy-rail underground stations:
              </p>
              <ul className="mt-4 space-y-3 text-xs">
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Hollywood / Western Station</strong>
                  <span className="text-[#62654F]">0.8 mi · 15 min walk / 3 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">14-min direct train to Downtown LA Union Station</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Hollywood / Vine Station</strong>
                  <span className="text-[#62654F]">1.1 mi · 20 min walk / 4 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Centrally located on Hollywood Walk of Fame</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Vermont / Sunset Station</strong>
                  <span className="text-[#62654F]">1.5 mi · 5 min drive / 8 min transit</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Access to Kaiser & Children's Hospital campuses</p>
                </li>
              </ul>
            </div>

            {/* Commuter Rail */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-[#F0EFE6]/40 p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#505728] text-white">
                  <Building2 size={22} />
                </span>
                <h3 className="font-display text-xl font-semibold text-[#292D1B]">
                  Commuter Rail Options
                </h3>
              </div>
              <p className="text-xs text-[#62654F]">
                Regional heavy-rail commuter networks & Amtrak:
              </p>
              <ul className="mt-4 space-y-3 text-xs">
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">LA Union Station (DTLA)</strong>
                  <span className="text-[#62654F]">5.5 mi · 16-22 min drive (or 18 min via subway)</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">All Metrolink lines & Amtrak Pacific Surfliner</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Glendale Metrolink Station</strong>
                  <span className="text-[#62654F]">6.4 mi · 15-20 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Ventura County & Antelope Valley Lines</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Burbank Downtown Station</strong>
                  <span className="text-[#62654F]">8.9 mi · 18-25 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Direct rail into Burbank media district</p>
                </li>
              </ul>
            </div>

            {/* Regional Airports */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-[#F0EFE6]/40 p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#505728] text-white">
                  <Plane size={22} />
                </span>
                <h3 className="font-display text-xl font-semibold text-[#292D1B]">
                  Nearby Airports
                </h3>
              </div>
              <p className="text-xs text-[#62654F]">
                Driving travel times to regional and international air hubs:
              </p>
              <ul className="mt-4 space-y-3 text-xs">
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Hollywood Burbank Airport (BUR)</strong>
                  <span className="text-[#62654F]">11.5 mi · 20–30 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Nearest airport with effortless security lines</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Los Angeles Int'l Airport (LAX)</strong>
                  <span className="text-[#62654F]">14.8 mi · 35–50 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Global international hub with worldwide routes</p>
                </li>
                <li className="rounded-sm border border-[#DADBCD] bg-white p-3">
                  <strong className="block text-[#292D1B]">Long Beach Airport (LGB)</strong>
                  <span className="text-[#62654F]">28.5 mi · 42–55 min drive</span>
                  <p className="mt-1 text-[11px] text-[#62654F]">Boutique domestic carrier airport</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. POINTS OF INTEREST (Shopping, Parks, Hospitals, Military)
      ======================================================== */}
      <section className="bg-[#F9F7F2] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#777C4C]">
              06 / Key Points of Interest
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,4.5vw,4.5rem)] tracking-tight">
              Shopping, Parks, Hospitals & Military Bases
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#62654F]">
              Distances, driving times, and walking times to essential services and iconic landmarks around Studio Pointe Apartments.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Shopping Centers */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 text-[#292D1B]">
                <ShoppingBag size={20} className="text-[#777C4C]" />
                <h3 className="font-display text-xl font-semibold">Shopping Centers</h3>
              </div>
              <ul className="space-y-3 text-xs">
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Sunset Gower Plaza (Target)</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>0.6 mi</span>
                    <span>3 min drive · 12 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Ovation Hollywood</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>1.8 mi</span>
                    <span>6 min drive · 30 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Melrose Ave Boutiques</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>1.4 mi</span>
                    <span>5 min drive · 22 min walk</span>
                  </div>
                </li>
                <li>
                  <strong className="text-[#292D1B]">The Grove & Farmers Market</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>3.4 mi</span>
                    <span>12 min drive</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Parks & Recreation */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 text-[#292D1B]">
                <Trees size={20} className="text-[#777C4C]" />
                <h3 className="font-display text-xl font-semibold">Parks & Nature</h3>
              </div>
              <ul className="space-y-3 text-xs">
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Lemon Grove Park</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>0.6 mi</span>
                    <span>2 min drive · 11 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Barnsdall Art Park</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>1.7 mi</span>
                    <span>6 min drive · 28 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Runyon Canyon Trails</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>2.6 mi</span>
                    <span>9 min drive</span>
                  </div>
                </li>
                <li>
                  <strong className="text-[#292D1B]">Griffith Park & Observatory</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>3.2 mi</span>
                    <span>10 min drive</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Hospitals & Healthcare */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 text-[#292D1B]">
                <HeartPulse size={20} className="text-[#777C4C]" />
                <h3 className="font-display text-xl font-semibold">Hospitals</h3>
              </div>
              <ul className="space-y-3 text-xs">
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">SoCal Hospital at Hollywood</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>0.9 mi</span>
                    <span>3 min drive · 16 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Kaiser Permanente Sunset</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>1.6 mi</span>
                    <span>5 min drive · 26 min walk</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Children's Hospital LA (CHLA)</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>1.8 mi</span>
                    <span>6 min drive</span>
                  </div>
                </li>
                <li>
                  <strong className="text-[#292D1B]">Cedars-Sinai Medical Center</strong>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>4.8 mi</span>
                    <span>15 min drive</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Military Bases */}
            <div className="rounded-tl-[36px] rounded-br-[36px] border border-[#DADBCD] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-2.5 text-[#292D1B]">
                <Shield size={20} className="text-[#777C4C]" />
                <h3 className="font-display text-xl font-semibold">Military Bases</h3>
              </div>
              <ul className="space-y-3 text-xs">
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">Los Angeles Air Force Base</strong>
                  <p className="text-[11px] text-[#62654F]">Space Systems Command (El Segundo)</p>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>18.2 mi</span>
                    <span>32–45 min drive</span>
                  </div>
                </li>
                <li className="border-b border-[#DADBCD]/50 pb-2.5">
                  <strong className="text-[#292D1B]">JFTB Los Alamitos</strong>
                  <p className="text-[11px] text-[#62654F]">Joint Forces Training Base</p>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>31.5 mi</span>
                    <span>45–60 min drive</span>
                  </div>
                </li>
                <li>
                  <strong className="text-[#292D1B]">NWS Seal Beach</strong>
                  <p className="text-[11px] text-[#62654F]">Naval Weapons Station</p>
                  <div className="mt-1 flex items-center justify-between text-[#62654F]">
                    <span>36.0 mi</span>
                    <span>50–65 min drive</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

    
      <section className="relative overflow-hidden border-t border-[#DADBCD] bg-[#E9E8D9] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div><p className="text-[10px] uppercase tracking-[0.22em] text-[#505728]">Your next chapter</p><h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,5.5rem)] leading-none tracking-tight text-[#292D1B]">Make Hollywood <span className="italic text-[#777C4C]">your home.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-[#62654F]">Experience Studio Pointe in person. Connect with our leasing team to plan your visit.</p></div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-4 rounded-full bg-[#505728] px-7 py-4 text-sm text-white hover:bg-[#363D1D]">Schedule a Tour <ArrowUpRight size={18}/></Link>
        </div>
      </section>
    </main>
  );
}

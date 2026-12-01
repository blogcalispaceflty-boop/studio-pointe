import { useEffect, useRef, useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
} from "motion/react";

import {
  ArrowLeft,
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Images,
  Pause,
  Play,
  Maximize2,
  X,
} from "lucide-react";

// ============================================
// EXISTING PROPERTY IMAGES
// ============================================

import img1 from "../../images/1.webp";
import img2 from "../../images/2.webp";
import img3 from "../../images/3.webp";
import img4 from "../../images/4.webp";
import img5 from "../../images/5.webp";
import img14 from "../../images/6.webp";
import img12 from "../../images/12.webp";

import vid from "../../video/hero.mp4";
import img6 from "../../images/1BR New Pictures/1.webp";
import img7 from "../../images/1BR New Pictures/2.webp";
import img8 from "../../images/1BR New Pictures/3.webp";
import img9 from "../../images/1BR New Pictures/4.webp";
import img10 from "../../images/1BR New Pictures/5.webp";
import img11 from "../../images/1BR New Pictures/6.webp";
import img13 from "../../images/1BR New Pictures/7.webp";

import img18 from "../../images/9.webp";
import img19 from "../../images/10.webp";
import img20 from "../../images/11.webp";
import img22 from "../../images/13.webp";
import img23 from "../../images/14.webp";
import img26 from "../../images/hero2.webp";

const EASE = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 5000;

// ============================================
// GALLERY DATA
// ============================================

const PHOTOS = [
  { image: img1 },
  { image: img2 },
  { image: img3 },
  { image: img14 },
  { image: img4 },
  { image: img5 },
  { image: img12 },
  { image: img18 },
  { image: img19 },
  { image: img20 },
  { image: img22 },
  { image: img23 },
  { image: img6 },
  { image: img7 },
  { image: img8 },
  { image: img9 },
  { image: img10 },
  { image: img11 },
  { image: img13 },
];

const formatNumber = (number) =>
  String(number).padStart(2, "0");

// ============================================
// ARCHITECTURAL GRILL PATTERN
// ============================================

function GrillPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 240 160"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="238"
        height="158"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {Array.from({ length: 15 }).map((_, index) => (
        <path
          key={index}
          d={`M${8 + index * 16} 0V160`}
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ))}

      <path
        d="M0 18H240 M0 142H240"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

// ============================================
// WINDOW INSPIRED SVG
// ============================================

function WindowPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="10"
        y="10"
        width="280"
        height="280"
        stroke="currentColor"
      />

      <rect
        x="25"
        y="25"
        width="250"
        height="250"
        stroke="currentColor"
      />

      <path
        d="M150 25V275 M25 150H275"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M50 25V275 M250 25V275"
        stroke="currentColor"
      />
    </svg>
  );
}

// ============================================
// SMALL GALLERY PHOTO CARD
// ============================================

function PreviewCard({
  photo,
  number,
  onClick,
  className = "",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${photo.title}`}
      className={`
        group relative flex w-full flex-col
        overflow-hidden border border-sunrise-border
        bg-white text-left
        transition-colors duration-300
        hover:border-sunrise-accent
        ${className}
      `}
    >
      {/* IMAGE */}

      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={photo.image}
          loading="lazy"
          draggable={false}
          className="
            h-full w-full object-cover
            transition-transform duration-1000
            motion-safe:group-hover:scale-110
          "
        />

        {/* IMAGE CORNER BUTTON */}

        <span
          className="
            absolute right-2 top-2
            flex h-8 w-8 items-center
            justify-center bg-sunrise-primary
            text-sunrise-heading
            transition-colors duration-300
            group-hover:bg-sunrise-heading
            group-hover:text-white
          "
        >
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </div>

      {/* CAPTION */}

      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <span className="truncate text-[9px] font-semibold uppercase tracking-wider text-sunrise-heading">
          {photo.title}
        </span>

        <span className="shrink-0 text-[10px] text-sunrise-gold">
          {formatNumber(number)}
        </span>
      </div>

      <span
        aria-hidden="true"
        className="
          absolute bottom-0 left-0
          h-[2px] w-0 bg-sunrise-accent
          transition-all duration-500
          group-hover:w-full
        "
      />
    </button>
  );
}

// ============================================
// MAIN GALLERY HERO
// ============================================

function VideoFrame() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = true;

    video.play().catch((error) => {
      console.warn("Video autoplay blocked:", error);
    });
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play().catch((error) => {
        console.error("Video playback failed:", error);
      });
    } else {
      video.pause();
    }
  };

  return (
    <figure
      className="
        group flex w-full min-w-0 flex-col
        border border-sunrise-border
        bg-sunrise-primary p-1.5
      "
    >
      {/* VIDEO FRAME */}

      <div
        className="
          relative aspect-[4/3]
          overflow-hidden bg-sunrise-dark
        "
      >
        <video
          ref={videoRef}
          poster={img26}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={(event) => {
            console.error(
              "Video loading error:",
              event.currentTarget.error
            );
          }}
          aria-label="Studio Pointe property video"
          className="block h-full w-full object-cover"
        >
          <source src={vid} type="video/mp4" />

          Your browser does not support video playback.
        </video>

        {/* VIDEO LABEL */}

        <span
          className="
            pointer-events-none absolute left-2 top-2
            bg-sunrise-primary px-2 py-1
            text-[9px] font-semibold uppercase
            tracking-wider text-sunrise-heading
          "
        >
          Property Video
        </span>

        {/* PLAY / PAUSE BUTTON */}

        <button
          type="button"
          onClick={toggleVideo}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="
            absolute bottom-2 right-2 z-10
            flex h-9 w-9 items-center justify-center
            bg-white/90 text-sunrise-heading
            backdrop-blur-md
            transition-all duration-300
            hover:bg-sunrise-primary
          "
        >
          {isPlaying ? (
            <Pause size={17} strokeWidth={1.5} />
          ) : (
            <Play size={17} strokeWidth={1.5} />
          )}
        </button>

        {/* CENTER PLAY BUTTON */}

        {!isPlaying && (
          <button
            type="button"
            onClick={toggleVideo}
            aria-label="Play property video"
            className="
              absolute left-1/2 top-1/2
              flex h-12 w-12
              -translate-x-1/2 -translate-y-1/2
              items-center justify-center
              rounded-full bg-white/90
              text-sunrise-heading
              backdrop-blur-md
              transition-all duration-300
              hover:scale-110
              hover:bg-sunrise-primary
            "
          >
            <Play size={22} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* VIDEO CAPTION */}

      <figcaption
        className="
          flex flex-1 items-center
          justify-between gap-2 px-2 py-2.5
        "
      >
        <span
          className="
            text-[9px] font-semibold uppercase
            tracking-wider text-sunrise-heading
            sm:text-[10px]
          "
        >
          Studio Pointe in motion
        </span>

        <span className="flex items-center gap-1.5">
          <span
            className={`
              h-1.5 w-1.5 rounded-full
              ${
                isPlaying
                  ? "animate-pulse bg-green-600"
                  : "bg-sunrise-heading/40"
              }
            `}
          />

          <span className="text-[9px] text-sunrise-heading">
            {isPlaying ? "Playing" : "Paused"}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function GalleryHero() {
  const sectionRef = useRef(null);
  const collectionRef = useRef(null);
  const lightboxRef = useRef(null);
  const lightboxTriggerRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const [activeSlide, setActiveSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const photo = PHOTOS[activeSlide];

  const isAutoplay =
    playing &&
    !hovered &&
    !focused &&
    !dragging &&
    !lightboxOpen &&
    !reducedMotion;

  // ============================================
  // SLIDER CONTROLS
  // ============================================

  const nextSlide = () => {
    setActiveSlide(
      (previous) => (previous + 1) % PHOTOS.length
    );
  };

  const prevSlide = () => {
    setActiveSlide(
      (previous) =>
        (previous - 1 + PHOTOS.length) % PHOTOS.length
    );
  };

  const selectSlide = (index) => {
    setActiveSlide(index);
  };

  const openLightbox = (index) => {
    lightboxTriggerRef.current = document.activeElement;

    setActiveSlide(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // ============================================
  // AUTOPLAY
  // ============================================

  useEffect(() => {
    if (!isAutoplay) return;

    const timer = window.setTimeout(() => {
      setActiveSlide(
        (previous) => (previous + 1) % PHOTOS.length
      );
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [activeSlide, isAutoplay]);

  // ============================================
  // LIGHTBOX DIALOG
  // ============================================

  useEffect(() => {
    const dialog = lightboxRef.current;

    if (!dialog) return;

    if (lightboxOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!lightboxOpen && dialog.open) {
      dialog.close();

      lightboxTriggerRef.current?.focus();
    }
  }, [lightboxOpen]);

  // ============================================
  // BODY SCROLL LOCK
  // ============================================

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxOpen]);

  // ============================================
  // KEYBOARD NAVIGATION
  // ============================================

  const handleKeyboard = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    }
  };

  // ============================================
  // SCROLL EFFECT
  // ============================================

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 30,
    mass: 0.5,
    restDelta: 0.001,
  });

  // Left text moves slowly upwards

  const textY = useTransform(
    progress,
    [0, 1],
    [0, -70]
  );

  // Image frame moves in the opposite direction

  const frameY = useTransform(
    progress,
    [0, 1],
    [0, 45]
  );

  // Background typography

  const backgroundX = useTransform(
    progress,
    [0, 1],
    ["5%", "-15%"]
  );

  // Architectural grill movement

  const grillY = useTransform(
    progress,
    [0, 1],
    [0, -50]
  );

  // ============================================
  // ENTRY ANIMATION
  // ============================================

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 30 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.85,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  const scrollToCollection = () => {
    collectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* ============================================
          PROFESSIONAL GALLERY HERO
      ============================================ */}

      <section
        ref={sectionRef}
        aria-label="Studio Pointe photo gallery"
        className="
          relative isolate overflow-hidden
          bg-white text-sunrise-heading
          pb-10 pt-[85px]
          sm:pb-14 sm:pt-[100px]
          lg:pb-20 lg:pt-[115px]
        "
      >
        {/* BACKGROUND TYPOGRAPHY */}

        <motion.span
          aria-hidden="true"
          style={
            reducedMotion
              ? undefined
              : { x: backgroundX }
          }
          className="
            pointer-events-none absolute
            -bottom-12 left-0 -z-10
            select-none whitespace-nowrap
            font-display
            text-[clamp(8rem,22vw,24rem)]
            leading-none tracking-[-0.08em]
            text-sunrise-heading/[0.025]
          "
        >
          Studio Pointe
        </motion.span>

        {/* BACKGROUND WINDOW SHAPE */}

        <WindowPattern
          className="
            absolute -right-24 -top-24
            -z-10 w-[400px]
            text-sunrise-accent/15
          "
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* ============================================
              TOP SECTION INFORMATION
          ============================================ */}

          <motion.div
            {...reveal()}
            className="
              flex items-center justify-between
              gap-4 border-b border-sunrise-line
              pb-5
            "
          >
            <div className="flex items-center gap-3">
              <span
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  bg-sunrise-heading text-xs
                  font-semibold text-white
                "
              >
                01
              </span>

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  sm:text-xs
                "
              >
                The Photo Journal
              </span>
            </div>

            <div className="hidden items-center gap-2 sm:flex">
              <MapPin
                size={15}
                strokeWidth={1.5}
                className="text-sunrise-gold"
              />

              <span className="text-[10px] uppercase tracking-[0.16em] text-sunrise-muted">
                Hollywood, Los Angeles
              </span>
            </div>
          </motion.div>

          {/* ============================================
              MAIN HERO GRID
          ============================================ */}

          <div
            className="
              mt-9 grid items-center
              gap-10 lg:mt-12
              lg:grid-cols-12 lg:gap-14
              xl:gap-20
            "
          >
            {/* ============================================
                LEFT SIDE — EDITORIAL CONTENT
            ============================================ */}

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { y: textY }
              }
              className="relative lg:col-span-5"
            >
              {/* PROPERTY LABEL */}

              <motion.div
                {...reveal(0.1)}
                className="mb-5 flex items-center gap-3"
              >
                <div
                  className="
                    flex h-9 w-9 items-center
                    justify-center
                    bg-sunrise-primary
                    text-sunrise-heading
                  "
                >
                  <Images size={19} strokeWidth={1.4} />
                </div>

                <span
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.18em]
                    text-sunrise-gold
                  "
                >
                  Studio Pointe Apartments
                </span>
              </motion.div>

              {/* MAIN HEADING */}

              <h1
                className="
                  font-display
                  text-[clamp(3.8rem,10vw,6rem)]
                  font-medium leading-[0.93]
                  tracking-[-0.055em]
                  lg:text-[clamp(3.5rem,5.7vw,6rem)]
                "
              >
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={
                      reducedMotion
                        ? false
                        : { y: "110%" }
                    }
                    animate={{ y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 1,
                      delay: reducedMotion ? 0 : 0.15,
                      ease: EASE,
                    }}
                    className="block"
                  >
                    Through
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-3">
                  <motion.span
                    initial={
                      reducedMotion
                        ? false
                        : { y: "110%" }
                    }
                    animate={{ y: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 1,
                      delay: reducedMotion ? 0 : 0.3,
                      ease: EASE,
                    }}
                    className="
                      block font-normal italic
                      text-sunrise-gold
                    "
                  >
                    our windows.
                  </motion.span>
                </span>
              </h1>

              {/* ARCHITECTURAL DIVIDER */}

              <motion.div
                {...reveal(0.35)}
                className="mt-5 flex items-center gap-1"
              >
                <span className="h-[3px] w-12 bg-sunrise-heading" />

                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-[3px] w-1 bg-sunrise-accent"
                  />
                ))}
              </motion.div>

              {/* DESCRIPTION */}

              <motion.p
                {...reveal(0.45)}
                className="
                  mt-6 max-w-md text-sm
                  leading-8 text-sunrise-text
                  sm:text-base
                "
              >
                Take a closer look at Studio Pointe
                Apartments. Explore our residences,
                thoughtfully designed interiors, and
                welcoming community through a collection
                of photographs that bring everyday living
                into focus.
              </motion.p>

              {/* EXPLORE BUTTON */}

              <motion.div
                {...reveal(0.55)}
                className="mt-7 flex flex-wrap items-center gap-5"
              >
                <button
                  type="button"
                  onClick={scrollToCollection}
                  className="
                    group inline-flex min-h-13
                    items-center justify-between
                    gap-6 bg-sunrise-heading
                    px-5 py-3 text-xs
                    font-semibold text-white
                    transition-colors duration-300
                    hover:bg-sunrise-dark
                    sm:px-6
                  "
                >
                  Explore Collection

                  <ArrowDownRight
                    size={19}
                    strokeWidth={1.5}
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                      group-hover:translate-y-1
                    "
                  />
                </button>

                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl">
                    {formatNumber(PHOTOS.length)}
                  </span>

                  <span className="text-[10px] uppercase tracking-wider text-sunrise-muted">
                    Photos + 1 Video
                  </span>
                </div>
              </motion.div>

              {/* ============================================
                  SMALL IMAGE PREVIEWS
              ============================================ */}

              <motion.div
                {...reveal(0.65)}
                className="
                  mt-9 grid grid-cols-2 gap-3
                  lg:mt-12
                "
              >
                <PreviewCard
                  photo={PHOTOS[2]}
                  number={3}
                  onClick={() => openLightbox(2)}
                />

                <VideoFrame />
              </motion.div>

              <motion.div
                {...reveal(0.7)}
                className="
                  mt-4 flex items-center
                  justify-between gap-3
                  text-[9px] uppercase
                  tracking-[0.16em] text-sunrise-muted
                "
              >
                <span>A closer look at home</span>

                <span className="h-px flex-1 bg-sunrise-line" />
              </motion.div>
            </motion.div>

            {/* ============================================
                RIGHT SIDE — MAIN GALLERY SLIDER
            ============================================ */}

            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { y: frameY }
              }
              className="
                relative pb-8 pl-3
                sm:pb-12 sm:pl-5
                lg:col-span-7
              "
            >
              {/* BUTTER YELLOW BACKDROP */}

              <div
                aria-hidden="true"
                className="
                  absolute bottom-0 left-0
                  right-6 top-0 bg-sunrise-primary
                "
              />

              {/* ARCHITECTURAL OUTLINE */}

              <div
                aria-hidden="true"
                className="
                  absolute bottom-5 left-2
                  right-2 top-3
                  border border-sunrise-heading/20
                "
              />

              <motion.div
                {...reveal(0.2)}
                className="relative mr-3 mt-5 sm:mr-5"
              >
                {/* ============================================
                    SLIDER CONTAINER
                ============================================ */}

                <div
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Studio Pointe photographs"
                  tabIndex={0}
                  onKeyDown={handleKeyboard}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                  onFocusCapture={() => setFocused(true)}
                  onBlurCapture={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget
                      )
                    ) {
                      setFocused(false);
                    }
                  }}
                  className="
                    relative overflow-hidden
                    bg-sunrise-heading
                    outline-none
                    focus-visible:ring-2
                    focus-visible:ring-sunrise-gold
                  "
                >
                  {/* MAIN IMAGE */}

                  <div
                    className="
                      relative h-[320px]
                      overflow-hidden
                      bg-sunrise-light
                      sm:h-[440px]
                      lg:h-[500px]
                      xl:h-[570px]
                    "
                  >
                    <AnimatePresence
                      initial={false}
                      mode="sync"
                    >
                      <motion.div
                        key={activeSlide}
                        initial={
                          reducedMotion
                            ? false
                            : {
                              opacity: 0,
                              clipPath:
                                "inset(0% 0% 0% 100%)",
                            }
                        }
                        animate={{
                          opacity: 1,
                          clipPath:
                            "inset(0% 0% 0% 0%)",
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.75,
                          ease: EASE,
                        }}
                        drag={
                          reducedMotion ? false : "x"
                        }
                        dragConstraints={{
                          left: 0,
                          right: 0,
                        }}
                        dragElastic={0.1}
                        onDragStart={() =>
                          setDragging(true)
                        }
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -50) {
                            nextSlide();
                          } else if (
                            info.offset.x > 50
                          ) {
                            prevSlide();
                          }

                          setDragging(false);
                        }}
                        className="
                          absolute inset-0
                          touch-pan-y overflow-hidden
                        "
                      >
                        <motion.img
                          src={photo.image}
                          alt={photo.title}
                          draggable={false}
                          fetchPriority={
                            activeSlide === 0
                              ? "high"
                              : "auto"
                          }
                          initial={
                            reducedMotion
                              ? false
                              : { scale: 1.08 }
                          }
                          animate={{ scale: 1 }}
                          transition={{
                            duration: reducedMotion ? 0 : 1.3,
                            ease: EASE,
                          }}
                          className="
                            h-full w-full
                            select-none object-cover
                            object-center
                          "
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* IMAGE COUNTER */}

                    <div
                      className="
                        absolute left-3 top-3 z-20
                        bg-white px-4 py-2
                        sm:left-5 sm:top-5
                      "
                    >
                      <span className="font-display text-2xl">
                        {formatNumber(activeSlide + 1)}
                      </span>

                      <span className="ml-1 text-[10px] text-sunrise-muted">
                        / {formatNumber(PHOTOS.length)}
                      </span>
                    </div>

                    {/* FULLSCREEN BUTTON */}

                    <button
                      type="button"
                      onClick={() =>
                        openLightbox(activeSlide)
                      }
                      aria-label="Open fullscreen image"
                      className="
                        absolute right-3 top-3 z-20
                        flex h-10 w-10 items-center
                        justify-center bg-white
                        text-sunrise-heading
                        transition-colors duration-300
                        hover:bg-sunrise-primary
                        sm:right-5 sm:top-5
                        sm:h-12 sm:w-12
                      "
                    >
                      <Maximize2
                        size={19}
                        strokeWidth={1.5}
                      />
                    </button>

                    {/* WHITE CORNER FRAME */}

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        bottom-4 right-4 z-10
                        h-10 w-10 border-b border-r
                        border-white/80
                        sm:h-14 sm:w-14
                      "
                    />
                  </div>

                  {/* ============================================
                      SLIDER BOTTOM CONTROLS
                  ============================================ */}

                  <div
                    className="
                      relative flex items-center
                      justify-between gap-3
                      bg-sunrise-heading
                      px-4 py-4 text-white
                      sm:px-6 sm:py-5
                    "
                  >
                    {/* CAPTION */}

                    <div
                      className="min-w-0 flex-1"
                      aria-live={
                        isAutoplay ? "off" : "polite"
                      }
                    >
                      <p
                        className="
                          text-[8px] uppercase
                          tracking-[0.18em]
                          text-sunrise-primary
                          sm:text-[9px]
                        "
                      >
                        Studio Pointe / Photo Journal
                      </p>

                      <AnimatePresence
                        mode="wait"
                        initial={false}
                      >
                        <motion.p
                          key={activeSlide}
                          initial={{
                            opacity: reducedMotion ? 1 : 0,
                            y: reducedMotion ? 0 : 8,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{
                            duration: reducedMotion ? 0 : 0.2,
                          }}
                          className="
                            mt-1 truncate font-display
                            text-lg sm:text-2xl
                          "
                        >
                          {photo.title}
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    {/* NAVIGATION BUTTONS */}

                    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                      {!reducedMotion && (
                        <button
                          type="button"
                          aria-label={
                            playing
                              ? "Pause slideshow"
                              : "Play slideshow"
                          }
                          onClick={() =>
                            setPlaying((previous) => !previous)
                          }
                          className="
                            flex h-9 w-9 items-center
                            justify-center
                            border border-white/20
                            text-sunrise-primary
                            transition-colors
                            hover:bg-white/10
                            sm:h-11 sm:w-11
                          "
                        >
                          {playing ? (
                            <Pause size={16} />
                          ) : (
                            <Play size={16} />
                          )}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous photograph"
                        className="
                          flex h-9 w-9 items-center
                          justify-center
                          border border-white/20
                          transition-colors
                          hover:bg-white/10
                          sm:h-11 sm:w-11
                        "
                      >
                        <ArrowLeft
                          size={19}
                          strokeWidth={1.5}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next photograph"
                        className="
                          flex h-9 w-9 items-center
                          justify-center
                          bg-sunrise-primary
                          text-sunrise-heading
                          transition-colors
                          hover:bg-white
                          sm:h-11 sm:w-11
                        "
                      >
                        <ArrowRight
                          size={19}
                          strokeWidth={1.5}
                        />
                      </button>
                    </div>
                  </div>

                  {/* AUTOPLAY PROGRESS */}

                  <div className="relative h-[3px] bg-white/10">
                    {isAutoplay && (
                      <motion.div
                        key={activeSlide}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: AUTOPLAY_MS / 1000,
                          ease: "linear",
                        }}
                        className="
                          absolute inset-0
                          origin-left
                          bg-sunrise-accent
                        "
                      />
                    )}
                  </div>
                </div>
              </motion.div>

              {/* BALCONY GRILL BELOW SLIDER */}

              <motion.div
                aria-hidden="true"
                style={
                  reducedMotion
                    ? undefined
                    : { y: grillY }
                }
                className="
                  pointer-events-none absolute
                  -bottom-5 right-0
                  w-28 sm:w-40
                "
              >
                <GrillPattern className="w-full text-sunrise-gold/60" />
              </motion.div>
            </motion.div>
          </div>

          {/* ============================================
              THUMBNAIL FILMSTRIP
          ============================================ */}

          <motion.div
            {...reveal(0.5)}
            className="
              mt-10 border-t
              border-sunrise-line pt-5
              lg:mt-16
            "
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 bg-sunrise-accent" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                  Browse Photographs
                </span>
              </div>

              <span className="text-[10px] text-sunrise-muted">
                {formatNumber(activeSlide + 1)} /{" "}
                {formatNumber(PHOTOS.length)}
              </span>
            </div>

            <div
              className="
                flex gap-2 overflow-x-auto
                pb-3 sm:gap-3
                [scrollbar-width:thin]
                [scrollbar-color:var(--color-sunrise-accent)_transparent]
              "
            >
              {PHOTOS.map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectSlide(index)}
                  aria-label={`View photograph ${index + 1}`}
                  aria-pressed={activeSlide === index}
                  className={`
                    group relative shrink-0
                    overflow-hidden border-2 p-1
                    transition-colors duration-300
                    ${activeSlide === index
                      ? "border-sunrise-gold bg-sunrise-primary"
                      : "border-transparent hover:border-sunrise-accent"
                    }
                  `}
                >
                  <div
                    className="
                      relative h-[60px] w-[85px]
                      overflow-hidden sm:h-[76px]
                      sm:w-[110px]
                    "
                  >
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      className={`
                        h-full w-full object-cover
                        transition-all duration-500
                        motion-safe:group-hover:scale-110
                        ${activeSlide === index
                          ? "opacity-100"
                          : "opacity-65 group-hover:opacity-100"
                        }
                      `}
                    />

                    <span
                      className={`
                        absolute bottom-0 left-0
                        px-2 py-1 text-[9px]
                        ${activeSlide === index
                          ? "bg-sunrise-primary text-sunrise-heading"
                          : "bg-sunrise-heading/80 text-white"
                        }
                      `}
                    >
                      {formatNumber(index + 1)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          GALLERY INTRODUCTION BANNER
      ============================================ */}

      <section
        className="
          relative isolate overflow-hidden
          bg-sunrise-primary py-14
          text-sunrise-heading
          md:py-20
        "
      >
        <GrillPattern
          className="
            absolute -right-16 -top-12
            -z-10 w-80
            text-sunrise-heading/10
          "
        />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: EASE,
            }}
            className="
              grid items-center gap-8
              lg:grid-cols-12 lg:gap-16
            "
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center bg-sunrise-heading text-xs text-white">
                  02
                </span>

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                  Discover Studio Pointe
                </span>
              </div>

              <h2
                className="
                  mt-6 font-display
                  text-[clamp(2.8rem,6vw,5rem)]
                  leading-[0.98] tracking-[-0.045em]
                "
              >
                Every frame,
                <span className="mt-2 block italic">
                  a little closer to home.
                </span>
              </h2>
            </div>

            <div className="border-l border-sunrise-heading/25 pl-5 lg:col-span-5 lg:pl-8">
              <p className="text-sm leading-8 sm:text-base">
                Discover spacious living areas,
                thoughtfully arranged layouts, generous
                kitchens, and the welcoming surroundings
                that make Studio Pointe Apartments a
                comfortable place to call home.
              </p>

              <div className="mt-6 flex items-start gap-3">
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                />

                <span className="text-xs leading-6">
                  915 N Wilton Place,
                  <br />
                  Los Angeles, CA 90038
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FULL PHOTO COLLECTION
      ============================================ */}

      <section
        ref={collectionRef}
        id="photo-collection"
        className="
          scroll-mt-16 bg-white
          py-16 text-sunrise-heading
          md:py-24
        "
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* SECTION HEADING */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: EASE,
            }}
            className="
              mb-9 flex flex-wrap items-end
              justify-between gap-5
              border-b border-sunrise-line pb-6
            "
          >
            <div>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-gold">
                03 / The Collection
              </p>

              <h2 className="font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">
                More than a photograph.
              </h2>
            </div>

            <span className="bg-sunrise-primary px-4 py-2 text-xs font-medium">
              {PHOTOS.length} Photographs
            </span>
          </motion.div>

          {/* ARCHITECTURAL BENTO GRID */}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {PHOTOS.map((item, index) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`Enlarge ${item.title}`}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.75,
                  delay: reducedMotion
                    ? 0
                    : (index % 3) * 0.1,
                  ease: EASE,
                }}
                className={`
                  group relative flex min-w-0
                  flex-col overflow-hidden
                  border border-sunrise-border
                  bg-sunrise-light text-left
                  ${index === 0 || index === 6
                    ? "sm:col-span-2"
                    : ""
                  }
                `}
              >
                <div
                  className="
                    relative h-[260px]
                    w-full overflow-hidden
                    sm:h-[300px] lg:h-[350px]
                  "
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    draggable={false}
                    className="
                      h-full w-full object-cover
                      transition-transform duration-1000
                      motion-safe:group-hover:scale-105
                    "
                  />

                  {/* PHOTO NUMBER */}

                  <span
                    className="
                      absolute left-3 top-3
                      bg-sunrise-primary px-3 py-2
                      text-xs font-semibold
                    "
                  >
                    {formatNumber(index + 1)}
                  </span>

                  {/* FULLSCREEN ICON */}

                  <span
                    className="
                      absolute bottom-3 right-3
                      flex h-11 w-11 items-center
                      justify-center bg-white
                      transition-colors duration-300
                      group-hover:bg-sunrise-heading
                      group-hover:text-white
                    "
                  >
                    <Maximize2
                      size={19}
                      strokeWidth={1.5}
                    />
                  </span>
                </div>

                {/* IMAGE CAPTION */}

                <div
                  className="
                    flex items-center
                    justify-between gap-4
                    px-4 py-4 sm:px-5
                  "
                >
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-sunrise-gold">
                      Studio Pointe / Gallery
                    </p>

                    <h3 className="mt-1 font-display text-xl sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.5}
                    className="
                      shrink-0 transition-transform
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />
                </div>

                <span
                  aria-hidden="true"
                  className="
                    absolute bottom-0 left-0
                    h-[3px] w-0 bg-sunrise-accent
                    transition-all duration-500
                    group-hover:w-full
                  "
                />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FULLSCREEN IMAGE LIGHTBOX
      ============================================ */}

      <dialog
        ref={lightboxRef}
        aria-label="Full screen property photograph"
        onKeyDown={handleKeyboard}
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={() => {
          setLightboxOpen(false);
          lightboxTriggerRef.current?.focus();
        }}
        className="
          fixed inset-0 m-0
          h-dvh max-h-none
          w-screen max-w-none
          border-0 bg-sunrise-dark
          p-0 text-white
          backdrop:bg-sunrise-dark/90
        "
      >
        {lightboxOpen && (
          <div className="flex h-full w-full flex-col">

            {/* LIGHTBOX HEADER */}

            <div
              className="
                flex shrink-0 items-center
                justify-between gap-4
                border-b border-white/10
                px-5 py-4 sm:px-8
              "
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sunrise-primary">
                  Studio Pointe Apartments
                </p>

                <p className="mt-1 font-display text-xl">
                  Photo Gallery
                </p>
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Close fullscreen gallery"
                className="
                  flex h-11 w-11 items-center
                  justify-center
                  border border-white/20
                  transition-colors
                  hover:bg-white/10
                "
              >
                <X size={23} strokeWidth={1.5} />
              </button>
            </div>

            {/* FULLSCREEN IMAGE */}

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.img
                  key={activeSlide}
                  src={photo.image}
                  alt={photo.title}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                  }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.25,
                  }}
                  drag={
                    reducedMotion ? false : "x"
                  }
                  dragConstraints={{
                    left: 0,
                    right: 0,
                  }}
                  dragElastic={0.1}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) {
                      nextSlide();
                    } else if (
                      info.offset.x > 50
                    ) {
                      prevSlide();
                    }
                  }}
                  draggable={false}
                  className="
                    absolute inset-0
                    h-full w-full
                    touch-pan-y object-contain
                    p-4 sm:p-8
                  "
                />
              </AnimatePresence>

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous fullscreen photograph"
                className="
                  absolute left-3 top-1/2
                  flex h-10 w-10 -translate-y-1/2
                  items-center justify-center
                  bg-white text-sunrise-heading
                  transition-colors
                  hover:bg-sunrise-primary
                  sm:left-7 sm:h-14 sm:w-14
                "
              >
                <ArrowLeft size={22} strokeWidth={1.5} />
              </button>

              {/* NEXT */}

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next fullscreen photograph"
                className="
                  absolute right-3 top-1/2
                  flex h-10 w-10 -translate-y-1/2
                  items-center justify-center
                  bg-sunrise-primary text-sunrise-heading
                  transition-colors hover:bg-white
                  sm:right-7 sm:h-14 sm:w-14
                "
              >
                <ArrowRight size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* LIGHTBOX CAPTION */}

            <div className="shrink-0 border-t border-white/10 px-5 py-4 sm:px-8">
              <div
                aria-live="polite"
                className="flex items-center justify-between gap-4"
              >
                <p className="font-display text-xl sm:text-2xl">
                  {photo.title}
                </p>

                <span className="text-xs tracking-widest text-sunrise-primary">
                  {formatNumber(activeSlide + 1)} /{" "}
                  {formatNumber(PHOTOS.length)}
                </span>
              </div>

              {/* LIGHTBOX THUMBNAILS */}

              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {PHOTOS.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => selectSlide(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={activeSlide === index}
                    className={`
                      shrink-0 border-2 p-1
                      ${activeSlide === index
                        ? "border-sunrise-primary"
                        : "border-transparent opacity-60 hover:opacity-100"
                      }
                    `}
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="
                        h-10 w-16 object-cover
                        sm:h-14 sm:w-20
                      "
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
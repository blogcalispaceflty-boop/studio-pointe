import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  ArrowUpRight,
  CalendarDays,
  Menu,
  X,
  UserRound,
  LogOut,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import Logo from "./StudioLogo";
import { useAuth } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Neighborhood", to: "/neighborhood" },
  { label: "Contact", to: "/contact" },
  { label: "Blog", to: "/blog" },
];

/* =========================================
   DESKTOP NAVIGATION LINK
========================================= */

function DesktopNavLink({ item }) {
  return (
    <NavLink
      to={item.to}
      end={item.to === "/"}
      className="
        group relative flex h-full items-center
        whitespace-nowrap px-3
        text-[13px] font-medium
        xl:px-5 xl:text-[14px]
      "
    >
      {({ isActive }) => (
        <>
          <span
            className={`transition-colors duration-300 ${
              isActive
                ? "text-white"
                : "text-white/85 group-hover:text-white"
            }`}
          >
            {item.label}
          </span>

          {/* Animated underline */}
          <span
            className={`
              absolute inset-x-3 bottom-[15px]
              h-[2px] origin-center
              bg-[#F4EDCF]
              transition-transform duration-300
              xl:inset-x-5
              ${
                isActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }
            `}
          />
        </>
      )}
    </NavLink>
  );
}

/* =========================================
   MAIN NAVBAR
========================================= */

export default function Navbar() {
  const { user, logout } = useAuth();

  const location = useLocation();
  const reducedMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastY = useRef(0);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  /* =========================================
     CLOSE MENU ON ROUTE CHANGE
  ========================================= */

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [location.pathname]);

  /* =========================================
     HIDE NAVBAR ON SCROLL DOWN
  ========================================= */

  useEffect(() => {
    lastY.current = Math.max(0, window.scrollY);

    setScrolled(window.scrollY > 20);

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY.current;

      setScrolled(currentY > 20);

      if (menuOpen || currentY < 100) {
        setHidden(false);
        lastY.current = currentY;
        return;
      }

      if (Math.abs(difference) < 5) return;

      setHidden(difference > 0);

      lastY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  /* =========================================
     ESCAPE KEY
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  /* =========================================
     RESPONSIVE RESIZE
  ========================================= */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /* =========================================
     BODY SCROLL LOCK
  ========================================= */

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = async () => {
    try {
      await logout();
      closeMenu();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      {/* MOBILE BACKDROP */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            onClick={closeMenu}
            aria-hidden="true"
            className="
              fixed inset-0 z-40
              bg-[#252819]/40
              backdrop-blur-sm lg:hidden
            "
          />
        )}
      </AnimatePresence>

      {/* MAIN HEADER */}

      <motion.header
        initial={
          reducedMotion
            ? false
            : { y: -70, opacity: 0 }
        }
        animate={{
          y: hidden && !menuOpen ? "-110%" : 0,
          opacity: 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.4,
          ease: EASE,
        }}
        onFocusCapture={() => setHidden(false)}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`
            relative w-full bg-[#F9F7F2]
            transition-shadow duration-300
            ${
              scrolled || menuOpen
                ? "shadow-[0_8px_30px_rgba(0,0,0,0.10)]"
                : "shadow-sm"
            }
          `}
        >
          {/* =========================================
              DESKTOP NAVBAR
          ========================================= */}

          <nav
            aria-label="Main navigation"
            className="
              relative hidden h-[76px]
              w-full items-center lg:flex
              xl:h-[84px]
            "
          >
            {/* LEFT LOGO SECTION */}

            <div
              className="
                relative z-20 flex h-full
                w-[23%] shrink-0 items-center
                pl-7 xl:w-[25%] xl:pl-12
                2xl:pl-16
              "
            >
              <Link
                to="/"
                aria-label="Studio Pointe Apartments Home"
                className="flex items-center"
              >
                <motion.div
                  whileHover={
                    reducedMotion
                      ? {}
                      : { scale: 1.025 }
                  }
                  transition={{ duration: 0.25 }}
                  className="
                    flex h-[50px] w-[180px]
                    items-center
                    xl:h-[58px] xl:w-[230px]
                    [&_svg]:max-h-full
                    [&_svg]:max-w-full
                    [&_img]:max-h-full
                    [&_img]:max-w-full
                    [&_img]:object-contain
                  "
                >
                  <Logo
                    variant="horizontal"
                    color="#292D1B"
                  />
                </motion.div>
              </Link>
            </div>

            {/* RIGHT OLIVE SECTION */}

            <div
              className="
                relative flex h-full min-w-0
                flex-1 items-center justify-between
                bg-[#505728]
                pr-5 xl:pr-10 2xl:pr-16
              "
            >
              {/* SMOOTH SVG CURVE */}

              <svg
                viewBox="0 0 160 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  right-full top-0
                  h-full w-[90px]
                  xl:w-[130px]
                  2xl:w-[160px]
                "
              >
                <path
                  d="
                    M 0 100
                    C 78 100, 73 0, 160 0
                    L 160 100
                    Z
                  "
                  fill="#505728"
                />
              </svg>

              {/* SUBTLE BACKGROUND GRADIENT */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0
                  bg-linear-to-r
                  from-transparent
                  via-[#FFFFFF]/[0.025]
                  to-[#252B10]/25
                "
              />

              {/* DESKTOP LINKS */}

              <ul
                className="
                  relative z-10 flex h-full
                  min-w-0 items-center
                "
              >
                {navigation.map((item) => (
                  <li
                    key={item.to}
                    className="h-full"
                  >
                    <DesktopNavLink item={item} />
                  </li>
                ))}
              </ul>

              {/* RIGHT CTA SECTION */}

              <div
                className="
                  relative z-10 ml-auto flex
                  h-full shrink-0 items-center
                  gap-4 xl:gap-7
                "
              >
                {/* Vertical separator */}

                <span
                  aria-hidden="true"
                  className="
                    h-8 w-px bg-white/35
                    xl:h-9
                  "
                />

                {/* Schedule a Tour */}

                <Link
                  to="/contact"
                  className="
                    group relative flex items-center
                    gap-2 whitespace-nowrap
                    py-3 text-[13px]
                    font-medium text-[#FFFFFF]
                    transition-colors duration-300
                    hover:text-[#F4EDCF]
                    xl:gap-3 xl:text-[14px]
                  "
                >
                  <CalendarDays
                    size={22}
                    strokeWidth={1.5}
                    className="
                      shrink-0 transition-transform
                      duration-300
                      group-hover:-rotate-6
                    "
                  />

                  <span>Schedule a Tour</span>

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.8}
                    className="
                      shrink-0 transition-transform
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />
                </Link>
              </div>
            </div>
          </nav>

          {/* =========================================
              MOBILE NAVBAR
          ========================================= */}

          <nav
            aria-label="Mobile header"
            className="
              relative flex h-[66px] w-full
              items-center justify-between
              overflow-hidden lg:hidden
              sm:h-[74px]
            "
          >
            {/* Mobile logo */}

            <Link
              to="/"
              onClick={closeMenu}
              aria-label="Studio Pointe Apartments Home"
              className="
                relative z-20 flex h-full
                items-center pl-4 sm:pl-6
              "
            >
              <div
                className="
                  flex h-[43px] w-[155px]
                  items-center
                  sm:h-[48px] sm:w-[190px]
                  [&_svg]:max-h-full
                  [&_svg]:max-w-full
                  [&_img]:max-h-full
                  [&_img]:max-w-full
                  [&_img]:object-contain
                "
              >
                <Logo
                  variant="horizontal"
                  color="#292D1B"
                  className="origin-left max-[359px]:scale-[0.74]"
                />
              </div>
            </Link>

            {/* Mobile olive section */}

            <div
              className="
                relative ml-auto flex h-full
                items-center gap-3
                bg-[#505728] pl-2 pr-4
                sm:gap-5 sm:pr-6
              "
            >
              {/* Mobile SVG curve */}

              <svg
                viewBox="0 0 80 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  right-full top-0 h-full w-[42px]
                  sm:w-[65px]
                "
              >
                <path
                  d="
                    M 0 100
                    C 38 100, 40 0, 80 0
                    L 80 100
                    Z
                  "
                  fill="#505728"
                />
              </svg>

              {/* Mobile tour button */}

              <Link
                to="/contact"
                onClick={closeMenu}
                aria-label="Schedule a Tour"
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  text-white transition-colors
                  hover:text-[#F4EDCF]
                  sm:w-auto sm:gap-2
                "
              >
                <CalendarDays
                  size={21}
                  strokeWidth={1.5}
                />

                <span className="hidden text-xs sm:block">
                  Schedule a Tour
                </span>
              </Link>

              <span className="h-7 w-px bg-white/30" />

              {/* Mobile menu toggle */}

              <button
                ref={menuButtonRef}
                type="button"
                aria-label={
                  menuOpen ? "Close menu" : "Open menu"
                }
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => {
                  setMenuOpen((previous) => !previous);
                  setHidden(false);
                }}
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full border border-white/25
                  text-white transition-colors
                  hover:bg-white/10
                "
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.span
                    key={menuOpen ? "close" : "open"}
                    initial={{
                      opacity: 0,
                      rotate: reducedMotion ? 0 : -45,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: reducedMotion ? 0 : 45,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.15,
                    }}
                  >
                    {menuOpen ? (
                      <X size={22} strokeWidth={1.5} />
                    ) : (
                      <Menu size={22} strokeWidth={1.5} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>
        </div>

        {/* =========================================
            MOBILE NAVIGATION DROPDOWN
        ========================================= */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{
                opacity: 0,
                y: reducedMotion ? 0 : -15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -15,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
                ease: EASE,
              }}
              className="
                absolute inset-x-0 top-full
                mx-3 mt-3 overflow-hidden
                rounded-2xl border border-[#DDDCCF]
                bg-[#F9F7F2] shadow-2xl
                sm:mx-6 lg:hidden
              "
            >
              {/* Mobile menu background shape */}

              <svg
                viewBox="0 0 400 180"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  right-0 top-0 h-36 w-full
                  text-[#E9E8D9]
                "
              >
                <path
                  d="M240 0 H400 V180 C280 160 340 60 240 0 Z"
                  fill="currentColor"
                />
              </svg>

              <div
                className="
                  relative max-h-[calc(100dvh-100px)]
                  overflow-y-auto p-5 sm:p-7
                "
              >
                {/* Mobile menu heading */}

                <div
                  className="
                    mb-5 flex items-center justify-between
                    border-b border-[#DCDCCD] pb-5
                  "
                >
                  <div>
                    <p
                      className="
                        text-[10px] font-semibold uppercase
                        tracking-[0.3em] text-[#777C4C]
                      "
                    >
                      Discover your home
                    </p>

                    <h2
                      className="
                        mt-2 font-display text-3xl
                        text-[#292D1B]
                      "
                    >
                      Studio Pointe
                    </h2>
                  </div>

                  {/* Architectural grill decoration */}

                  <div
                    aria-hidden="true"
                    className="flex h-12 items-end gap-[5px]"
                  >
                    {[24, 36, 48, 36, 24].map(
                      (height, index) => (
                        <span
                          key={index}
                          style={{ height }}
                          className="
                            w-[3px] rounded-t-full
                            bg-[#777C4C]/60
                          "
                        />
                      )
                    )}
                  </div>
                </div>

                {/* Mobile navigation links */}

                <nav aria-label="Mobile navigation">
                  <ul className="space-y-1">
                    {navigation.map((item, index) => (
                      <motion.li
                        key={item.to}
                        initial={{
                          opacity: 0,
                          x: reducedMotion ? 0 : -15,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: reducedMotion ? 0 : 0.3,
                          delay: reducedMotion
                            ? 0
                            : index * 0.04,
                          ease: EASE,
                        }}
                      >
                        <NavLink
                          to={item.to}
                          end={item.to === "/"}
                          onClick={closeMenu}
                          className={({ isActive }) =>
                            `
                              group flex items-center
                              justify-between gap-4
                              rounded-lg px-4 py-3
                              transition-all duration-300
                              ${
                                isActive
                                  ? "bg-[#505728] text-white"
                                  : "text-[#393D2B] hover:bg-[#E9E8D9]"
                              }
                            `
                          }
                        >
                          <div className="flex items-center gap-4">
                            <span
                              className="
                                text-[10px] tabular-nums
                                opacity-60
                              "
                            >
                              {String(index + 1).padStart(
                                2,
                                "0"
                              )}
                            </span>

                            <span className="font-display text-xl">
                              {item.label}
                            </span>
                          </div>

                          <ArrowUpRight
                            size={17}
                            strokeWidth={1.5}
                            className="
                              transition-transform duration-300
                              group-hover:-translate-y-0.5
                              group-hover:translate-x-0.5
                            "
                          />
                        </NavLink>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* =========================================
                    AUTHENTICATION
                ========================================= */}

                <div
                  className="
                    mt-5 border-t border-[#DCDCCD] pt-4
                  "
                >
                  {user ? (
                    <div
                      className="
                        flex items-center
                        justify-between gap-3
                      "
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="
                            flex h-10 w-10 shrink-0
                            items-center justify-center
                            rounded-full bg-[#E9E8D9]
                            text-[#505728]
                          "
                        >
                          <UserRound size={18} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] text-[#777C4C]">
                            Welcome back
                          </p>

                          <p
                            className="
                              truncate text-sm font-semibold
                              text-[#292D1B]
                            "
                          >
                            {user.name}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="
                          flex shrink-0 items-center gap-2
                          rounded-lg border border-[#DCDCCD]
                          px-3 py-2 text-xs
                          text-[#505728]
                          transition-colors
                          hover:bg-[#E9E8D9]
                        "
                      >
                        <LogOut size={15} />
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <Link
                        to="/login"
                        onClick={closeMenu}
                        className="
                          flex items-center justify-center
                          gap-2 rounded-lg
                          border border-[#DCDCCD]
                          px-3 py-3 text-xs font-medium
                          text-[#505728]
                          transition-colors
                          hover:bg-[#E9E8D9]
                        "
                      >
                        <UserRound size={16} />
                        Sign In
                      </Link>

                      <Link
                        to="/register"
                        onClick={closeMenu}
                        className="
                          flex items-center justify-center
                          rounded-lg bg-[#E9E8D9]
                          px-3 py-3 text-xs font-medium
                          text-[#505728]
                          transition-colors
                          hover:bg-[#DDDFCB]
                        "
                      >
                        Create Account
                      </Link>
                    </div>
                  )}
                </div>

                {/* MOBILE SCHEDULE TOUR CTA */}

                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="
                    group mt-5 flex items-center
                    justify-between gap-3
                    rounded-lg bg-[#505728]
                    px-5 py-4 text-white
                    transition-colors duration-300
                    hover:bg-[#3E451E]
                  "
                >
                  <div className="flex items-center gap-3">
                    <CalendarDays
                      size={20}
                      strokeWidth={1.5}
                    />

                    <span className="text-sm font-medium">
                      Schedule a Tour
                    </span>
                  </div>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="
                      transition-transform duration-300
                      group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                    "
                  />
                </Link>

                {/* MOBILE FOOTER */}

                <p
                  className="
                    mt-6 text-center text-[9px]
                    uppercase tracking-[0.2em]
                    text-[#777C4C]
                  "
                >
                  Studio Pointe Apartments · Los Angeles
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  LayoutDashboard,
  FileText,
  MessageSquare,
  MapPin,
} from "lucide-react";

import { api } from "../services/api";

const EASE = [0.22, 1, 0.36, 1];

// ============================================
// MANAGEMENT FEATURES
// ============================================

const features = [
  {
    icon: LayoutDashboard,
    title: "Property dashboard",
    description: "Manage your property from one workspace.",
  },
  {
    icon: FileText,
    title: "Website & journal content",
    description: "Create, edit and manage website articles.",
  },
  {
    icon: MessageSquare,
    title: "Leasing inquiries",
    description: "Stay connected with prospective residents.",
  },
];

// ============================================
// STUDIO POINTE BRAND SYMBOL
// ============================================

function StudioSymbol({ className = "" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <rect
        x="9"
        y="9"
        width="30"
        height="30"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M24 9V39 M9 24H39"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M14 24V39 M19 24V39 M29 24V39 M34 24V39"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

// ============================================
// STUDIO POINTE LOGO
// ============================================

function StudioPointeLogo() {
  return (
    <div className="flex items-center gap-4">
      <StudioSymbol
        className="
          h-12 w-12 shrink-0
          text-sunrise-heading
          sm:h-14 sm:w-14
        "
      />

      <div>
        <p
          className="
            font-display text-3xl
            leading-none tracking-tight
            text-sunrise-heading
            sm:text-4xl
          "
        >
          Studio Pointe
        </p>

        <p
          className="
            mt-2 text-[9px] font-semibold
            uppercase tracking-[0.32em]
            text-sunrise-gold
          "
        >
          Apartments
        </p>
      </div>
    </div>
  );
}

// ============================================
// ARCHITECTURAL WINDOW PATTERN
// ============================================

function WindowPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="398"
        height="398"
        stroke="currentColor"
      />

      <rect
        x="20"
        y="20"
        width="360"
        height="360"
        stroke="currentColor"
      />

      <path
        d="M200 20V380 M20 200H380"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M55 20V380 M345 20V380"
        stroke="currentColor"
      />

      {Array.from({ length: 20 }).map((_, index) => (
        <path
          key={index}
          d={`M${26 + index * 18} 260V380`}
          stroke="currentColor"
        />
      ))}

      <path
        d="M20 260H380 M20 365H380"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

// ============================================
// BALCONY GRILL PATTERN
// ============================================

function GrillPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="398"
        height="98"
        stroke="currentColor"
      />

      {Array.from({ length: 25 }).map((_, index) => (
        <path
          key={index}
          d={`M${8 + index * 16} 0V100`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}

      <path
        d="M0 12H400 M0 88H400"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

// ============================================
// ADMIN LOGIN COMPONENT
// ============================================

export default function AdminLogin() {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ============================================
  // LOGIN API
  // ============================================

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await api.post("/api/admin/login", {
        email: email.trim(),
        password,
      });

      navigate("/admin/dashboard", {
        replace: true,
      });
    } catch (err) {
      const status = err.response?.status;

      if (status === 419) {
        setError(
          "Your session has expired. Please refresh and try again."
        );
      } else if (status === 429) {
        setError(
          "Too many login attempts. Please try again later."
        );
      } else if (status === 422) {
        setError(
          err.response?.data?.errors?.email?.[0] ||
            err.response?.data?.errors?.password?.[0] ||
            err.response?.data?.message ||
            "Please check your login credentials."
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to sign in. Please check your credentials."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // ENTRANCE ANIMATION
  // ============================================

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 25 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.8,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <main
      className="
        relative isolate min-h-[100svh]
        overflow-hidden
        bg-sunrise-background
        p-3 text-sunrise-heading
        sm:p-5 lg:p-7
      "
    >
      {/* BACKGROUND TYPOGRAPHY */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-14 left-0 -z-10
          select-none whitespace-nowrap
          font-display
          text-[clamp(8rem,24vw,26rem)]
          leading-none tracking-[-0.08em]
          text-sunrise-heading/[0.025]
        "
      >
        Studio Pointe
      </span>

      {/* MAIN LAYOUT */}

      <div
        className="
          relative mx-auto grid
          min-h-[calc(100svh-24px)]
          max-w-[1600px] gap-3
          sm:min-h-[calc(100svh-40px)]
          lg:min-h-[calc(100svh-56px)]
          lg:grid-cols-[1.05fr_0.95fr]
          lg:gap-5
        "
      >
        {/* ============================================
            LEFT SIDE — BRAND PANEL
        ============================================ */}

        <section
          className="
            relative isolate hidden
            min-h-[720px] flex-col
            justify-between overflow-hidden
            border border-sunrise-border
            bg-sunrise-primary
            p-10 lg:flex xl:p-16
          "
        >
          {/* ARCHITECTURAL INNER BORDER */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-4 -z-10
              border border-sunrise-heading/15
            "
          />

          {/* DECORATIVE WINDOW PATTERN */}

          <motion.div
            aria-hidden="true"
            initial={
              reducedMotion
                ? false
                : { x: 50, opacity: 0 }
            }
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 1.5,
              ease: EASE,
            }}
            className="
              pointer-events-none absolute
              -right-36 -top-32 -z-10
              w-[500px]
              text-sunrise-heading/[0.07]
            "
          >
            <WindowPattern className="w-full" />
          </motion.div>

          {/* ============================================
              TOP BRANDING
          ============================================ */}

          <motion.div {...reveal(0.05)}>
            <StudioPointeLogo />

            <div
              className="
                mt-8 inline-flex items-center
                gap-3 border border-sunrise-heading/20
                bg-white/25 px-4 py-3
              "
            >
              <span className="h-2 w-2 bg-sunrise-gold" />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.16em]
                "
              >
                Property administration
              </span>
            </div>

            {/* ARCHITECTURAL DIVIDER */}

            <div className="mt-7 flex items-center gap-1">
              <span className="h-[3px] w-14 bg-sunrise-heading" />

              {Array.from({ length: 10 }).map(
                (_, index) => (
                  <span
                    key={index}
                    className="
                      h-[3px] w-1
                      bg-sunrise-gold/50
                    "
                  />
                )
              )}
            </div>
          </motion.div>

          {/* ============================================
              MAIN BRAND CONTENT
          ============================================ */}

          <motion.div
            {...reveal(0.15)}
            className="relative my-12 xl:my-16"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-sunrise-gold" />

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.22em]
                  text-sunrise-gold
                "
              >
                Your management workspace
              </span>
            </div>

            <h1
              className="
                max-w-2xl font-display
                text-[clamp(3.5rem,5.3vw,6.5rem)]
                font-normal leading-[0.98]
                tracking-[-0.055em]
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
                    ease: EASE,
                  }}
                  className="block"
                >
                  Every detail
                </motion.span>
              </span>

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
                    delay: reducedMotion ? 0 : 0.1,
                    ease: EASE,
                  }}
                  className="block"
                >
                  matters.
                </motion.span>
              </span>

              <span
                className="
                  mt-2 block italic
                  text-sunrise-gold
                "
              >
                Manage with purpose.
              </span>
            </h1>

            <p
              className="
                mt-7 max-w-md text-sm
                leading-8 text-sunrise-text
                xl:text-base
              "
            >
              Your dedicated workspace for managing
              website content, leasing inquiries,
              journal articles and the Studio Pointe
              Apartments community.
            </p>

            {/* MANAGEMENT FEATURES */}

            <div
              className="
                mt-9 space-y-5
                border-t border-sunrise-heading/15
                pt-7
              "
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, x: -20 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.7,
                      delay: reducedMotion
                        ? 0
                        : 0.3 + index * 0.1,
                      ease: EASE,
                    }}
                    className="flex items-start gap-4"
                  >
                    <span
                      className="
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        border border-sunrise-heading/20
                        bg-white/30
                        text-sunrise-heading
                      "
                    >
                      <Icon size={22} strokeWidth={1.5} />
                    </span>

                    <div>
                      <h3 className="text-sm font-semibold">
                        {feature.title}
                      </h3>

                      <p
                        className="
                          mt-1 text-xs leading-6
                          text-sunrise-text
                        "
                      >
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ============================================
              BOTTOM ARCHITECTURAL DETAILS
          ============================================ */}

          <motion.div {...reveal(0.3)}>
            <GrillPattern
              className="
                mb-7 w-full
                text-sunrise-heading/20
              "
            />

            <div
              className="
                flex flex-wrap items-center
                justify-between gap-5
                border-t border-sunrise-heading/20
                pt-6
              "
            >
              <div className="flex items-center gap-3">
                <span
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    bg-sunrise-heading text-white
                  "
                >
                  <ShieldCheck
                    size={23}
                    strokeWidth={1.5}
                  />
                </span>

                <div>
                  <p className="text-xs font-semibold">
                    Restricted workspace
                  </p>

                  <p
                    className="
                      mt-1 text-[11px]
                      text-sunrise-text
                    "
                  >
                    Authorized administrators only
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin
                  size={17}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-[11px] font-semibold">
                    Hollywood, California
                  </p>

                  <p
                    className="
                      mt-1 text-[10px]
                      text-sunrise-text
                    "
                  >
                    915 N Wilton Place
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ============================================
            RIGHT SIDE — ADMIN LOGIN PANEL
        ============================================ */}

        <section
          className="
            relative isolate flex min-w-0
            flex-col justify-center
            overflow-hidden
            border border-sunrise-border
            bg-white px-6 py-10
            sm:px-12 sm:py-16
            lg:px-14 xl:px-20
          "
        >
          {/* CORNER DECORATION */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              right-0 top-0 -z-10
              h-20 w-20
              border-b border-l
              border-sunrise-border
              bg-sunrise-light
              sm:h-28 sm:w-28
            "
          />

          <WindowPattern
            className="
              absolute -bottom-24 -right-24
              -z-10 w-72
              text-sunrise-accent/10
            "
          />

          <div className="relative mx-auto w-full max-w-[460px]">

            {/* BACK TO WEBSITE */}

            <motion.div
              {...reveal()}
              className="mb-8"
            >
              <Link
                to="/"
                className="
                  group inline-flex items-center
                  gap-3 text-[10px] font-semibold
                  uppercase tracking-wider
                  transition-colors
                  hover:text-sunrise-gold
                "
              >
                <span
                  className="
                    flex h-9 w-9 items-center
                    justify-center
                    border border-sunrise-border
                    bg-sunrise-background
                    transition-colors
                    group-hover:bg-sunrise-primary
                  "
                >
                  <ArrowLeft
                    size={16}
                    strokeWidth={1.5}
                  />
                </span>

                Back to website
              </Link>
            </motion.div>

            {/* MOBILE BRAND LOGO */}

            <motion.div
              {...reveal(0.05)}
              className="
                mb-8 border-b
                border-sunrise-border
                pb-7 lg:hidden
              "
            >
              <StudioPointeLogo />
            </motion.div>

            {/* ============================================
                LOGIN HEADER
            ============================================ */}

            <motion.div {...reveal(0.1)}>
              <div className="flex items-center gap-4">
                <span
                  className="
                    flex h-14 w-14 shrink-0
                    items-center justify-center
                    bg-sunrise-primary
                    text-sunrise-heading
                    sm:h-16 sm:w-16
                  "
                >
                  <LockKeyhole
                    size={27}
                    strokeWidth={1.5}
                  />
                </span>

                <div>
                  <p
                    className="
                      text-[10px] font-semibold
                      uppercase tracking-[0.2em]
                      text-sunrise-gold
                    "
                  >
                    Management portal
                  </p>

                  <p
                    className="
                      mt-1 text-xs
                      text-sunrise-muted
                    "
                  >
                    Administrator access
                  </p>
                </div>
              </div>

              <p
                className="
                  mt-9 text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-sunrise-gold
                "
              >
                Welcome back
              </p>

              <h2
                className="
                  mt-3 font-display
                  text-[clamp(3.2rem,5vw,5.5rem)]
                  font-normal leading-[0.98]
                  tracking-[-0.045em]
                "
              >
                Admin

                <span
                  className="
                    mt-2 block italic
                    text-sunrise-gold
                  "
                >
                  Sign in.
                </span>
              </h2>

              <p
                className="
                  mt-5 max-w-sm text-sm
                  leading-7 text-sunrise-text
                "
              >
                Enter your administrator credentials
                to access the Studio Pointe Apartments
                management dashboard.
              </p>

              {/* HEADER DIVIDER */}

              <div className="mt-6 flex items-center gap-1">
                <span className="h-[3px] w-12 bg-sunrise-heading" />

                {Array.from({ length: 8 }).map(
                  (_, index) => (
                    <span
                      key={index}
                      className="
                        h-[3px] w-1
                        bg-sunrise-accent
                      "
                    />
                  )
                )}
              </div>
            </motion.div>

            {/* ============================================
                LOGIN FORM
            ============================================ */}

            <motion.form
              {...reveal(0.2)}
              onSubmit={submit}
              aria-busy={loading}
              className="mt-9 space-y-6"
            >
              {/* EMAIL ADDRESS */}

              <div>
                <label
                  htmlFor="admin-email"
                  className="
                    mb-3 block text-[10px]
                    font-semibold uppercase
                    tracking-[0.14em]
                    text-sunrise-heading
                  "
                >
                  Email address
                </label>

                <div
                  className="
                    group flex items-center gap-3
                    border border-sunrise-border
                    bg-sunrise-background px-4
                    transition-all duration-300
                    focus-within:border-sunrise-gold
                    focus-within:bg-white
                    focus-within:ring-2
                    focus-within:ring-sunrise-accent/20
                  "
                >
                  <Mail
                    size={19}
                    strokeWidth={1.5}
                    className="
                      shrink-0 text-sunrise-muted
                      group-focus-within:text-sunrise-gold
                    "
                  />

                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    disabled={loading}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="admin@example.com"
                    className="
                      h-14 min-w-0 flex-1
                      bg-transparent text-sm
                      text-sunrise-heading
                      outline-none
                      placeholder:text-sunrise-muted
                      disabled:opacity-60
                    "
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div>
                <label
                  htmlFor="admin-password"
                  className="
                    mb-3 block text-[10px]
                    font-semibold uppercase
                    tracking-[0.14em]
                    text-sunrise-heading
                  "
                >
                  Password
                </label>

                <div
                  className="
                    group flex items-center gap-3
                    border border-sunrise-border
                    bg-sunrise-background px-4
                    transition-all duration-300
                    focus-within:border-sunrise-gold
                    focus-within:bg-white
                    focus-within:ring-2
                    focus-within:ring-sunrise-accent/20
                  "
                >
                  <LockKeyhole
                    size={19}
                    strokeWidth={1.5}
                    className="
                      shrink-0 text-sunrise-muted
                      group-focus-within:text-sunrise-gold
                    "
                  />

                  <input
                    id="admin-password"
                    name="password"
                    type={
                      showPassword ? "text" : "password"
                    }
                    required
                    autoComplete="current-password"
                    value={password}
                    disabled={loading}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your password"
                    className="
                      h-14 min-w-0 flex-1
                      bg-transparent text-sm
                      text-sunrise-heading
                      outline-none
                      placeholder:text-sunrise-muted
                      disabled:opacity-60
                    "
                  />

                  {/* SHOW / HIDE PASSWORD */}

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-pressed={showPassword}
                    onClick={() =>
                      setShowPassword(
                        (previous) => !previous
                      )
                    }
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      text-sunrise-muted
                      transition-colors duration-300
                      hover:bg-sunrise-light
                      hover:text-sunrise-heading
                    "
                  >
                    {showPassword ? (
                      <EyeOff
                        size={18}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <Eye
                        size={18}
                        strokeWidth={1.5}
                      />
                    )}
                  </button>
                </div>
              </div>

              {/* ============================================
                  ERROR MESSAGE
              ============================================ */}

              {error && (
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: -8 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  role="alert"
                  className="
                    flex items-start gap-3
                    border-l-4 border-red-500
                    bg-red-50 p-4
                    text-sm leading-6 text-red-700
                  "
                >
                  <AlertCircle
                    size={19}
                    className="mt-0.5 shrink-0"
                  />

                  <p>{error}</p>
                </motion.div>
              )}

              {/* ============================================
                  SUBMIT BUTTON
              ============================================ */}

              <button
                type="submit"
                disabled={loading}
                className="
                  group relative flex w-full
                  items-center justify-between
                  gap-4 overflow-hidden
                  bg-sunrise-heading p-2 pl-6
                  text-white
                  transition-all duration-300
                  hover:bg-sunrise-hover
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <span
                  className="
                    text-[11px] font-semibold
                    uppercase tracking-[0.12em]
                  "
                >
                  {loading
                    ? "Signing in..."
                    : "Sign in to dashboard"}
                </span>

                <span
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    bg-sunrise-primary
                    text-sunrise-heading
                    sm:h-14 sm:w-14
                  "
                >
                  {loading ? (
                    <LoaderCircle
                      size={22}
                      className="animate-spin"
                    />
                  ) : (
                    <ArrowUpRight
                      size={23}
                      strokeWidth={1.5}
                      className="
                        transition-transform duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                      "
                    />
                  )}
                </span>
              </button>
            </motion.form>

            {/* ============================================
                SECURITY INFORMATION
            ============================================ */}

            <motion.div
              {...reveal(0.3)}
              className="
                mt-8 border
                border-sunrise-border
                bg-sunrise-background p-4
              "
            >
              <div className="flex items-start gap-3">
                <span
                  className="
                    flex h-10 w-10 shrink-0
                    items-center justify-center
                    bg-sunrise-light
                    text-sunrise-heading
                  "
                >
                  <ShieldCheck
                    size={21}
                    strokeWidth={1.5}
                  />
                </span>

                <div>
                  <h3 className="text-xs font-semibold">
                    Restricted administration portal
                  </h3>

                  <p
                    className="
                      mt-1 text-[11px]
                      leading-5 text-sunrise-text
                    "
                  >
                    This workspace is intended for
                    authorized Studio Pointe Apartments
                    administrators only.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ============================================
                BOTTOM BRANDING
            ============================================ */}

            <motion.div
              {...reveal(0.35)}
              className="
                mt-8 border-t
                border-sunrise-border pt-6
              "
            >
              <div className="flex items-center justify-center gap-2">
                <StudioSymbol
                  className="
                    h-5 w-5
                    text-sunrise-gold
                  "
                />

                <p
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.15em]
                    text-sunrise-heading
                  "
                >
                  Studio Pointe Apartments
                </p>
              </div>

              <p
                className="
                  mt-3 text-center text-[10px]
                  leading-6 text-sunrise-muted
                "
              >
                © {new Date().getFullYear()} Studio Pointe
                Apartments. All rights reserved.
              </p>

              <p
                className="
                  text-center text-[9px]
                  uppercase tracking-wider
                  text-sunrise-muted
                "
              >
                Property administration · Los Angeles
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
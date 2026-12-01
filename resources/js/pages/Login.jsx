import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Mail,
  Lock,
  ArrowUpRight,
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Building2,
  MapPin,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

const inputClass = `
  h-14 w-full
  border border-sunrise-border
  bg-sunrise-background
  pl-12 pr-4
  text-sm text-sunrise-heading
  outline-none transition-all duration-300
  placeholder:text-sunrise-muted
  focus:border-sunrise-gold
  focus:bg-white
  focus:ring-2 focus:ring-sunrise-accent/20
`;

// ============================================
// ARCHITECTURAL WINDOW PATTERN
// ============================================

function WindowPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 340 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {/* OUTER FRAME */}

      <rect
        x="1"
        y="1"
        width="338"
        height="258"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* INNER FRAME */}

      <rect
        x="14"
        y="14"
        width="312"
        height="232"
        stroke="currentColor"
      />

      {/* WINDOW DIVIDERS */}

      <path
        d="M170 14V246 M14 130H326"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      {/* BALCONY GRILL */}

      {Array.from({ length: 20 }).map((_, index) => (
        <path
          key={index}
          d={`M${18 + index * 16} 170V246`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}

      <path
        d="M14 170H326 M14 235H326"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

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
// MAIN LOGIN PAGE
// ============================================

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const reduced = useReducedMotion();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname || "/";

  // ============================================
  // HANDLE INPUT CHANGES
  // ============================================

  const handleChange = (event) => {
    const { name, value, type, checked } =
      event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (error) {
      setError("");
    }
  };

  // ============================================
  // LOGIN SUBMISSION
  // ============================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      await login(formData);

      navigate(from, {
        replace: true,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.email?.[0] ||
          "Failed to sign in. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
        relative isolate flex min-h-[90vh]
        items-center justify-center
        overflow-hidden bg-sunrise-background
        px-4 pb-16 pt-28
        text-sunrise-heading
        sm:px-6 sm:pt-32
        lg:px-10 lg:py-36
      "
    >
      {/* ============================================
          BACKGROUND ARCHITECTURAL DECORATIONS
      ============================================ */}

      <WindowPattern
        className="
          absolute -right-32 -top-20 -z-10
          hidden w-[500px]
          text-sunrise-accent/15 lg:block
        "
      />

      <WindowPattern
        className="
          absolute -bottom-32 -left-28 -z-10
          hidden w-[450px]
          text-sunrise-accent/10 lg:block
        "
      />

      {/* BACKGROUND TYPOGRAPHY */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-14 left-0 -z-10
          select-none whitespace-nowrap
          font-display
          text-[clamp(8rem,24vw,25rem)]
          leading-none tracking-[-0.08em]
          text-sunrise-heading/[0.025]
        "
      >
        Studio Pointe
      </span>

      <div className="relative mx-auto w-full max-w-6xl">

        {/* BACK TO HOME */}

        <motion.div
          initial={
            reduced ? false : { opacity: 0, y: -10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.6,
          }}
          className="mb-5"
        >
          <Link
            to="/"
            className="
              group inline-flex items-center gap-3
              text-[11px] font-semibold uppercase
              tracking-wider text-sunrise-heading
              transition-colors hover:text-sunrise-gold
            "
          >
            <span
              className="
                flex h-9 w-9 items-center justify-center
                border border-sunrise-border
                bg-white transition-colors
                group-hover:bg-sunrise-primary
              "
            >
              <ArrowLeft size={17} strokeWidth={1.5} />
            </span>

            Back to home
          </Link>
        </motion.div>

        {/* ============================================
            MAIN LOGIN CONTAINER
        ============================================ */}

        <motion.div
          initial={
            reduced ? false : { opacity: 0, y: 30 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.85,
            ease: EASE,
          }}
          className="
            relative grid overflow-hidden
            border border-sunrise-border
            bg-white
            lg:grid-cols-12
          "
        >
          {/* ============================================
              LEFT SIDE — STUDIO POINTE BRANDING
          ============================================ */}

          <div
            className="
              relative isolate hidden flex-col
              justify-between overflow-hidden
              bg-sunrise-primary p-10
              lg:col-span-5 lg:flex xl:p-12
            "
          >
            {/* DECORATIVE CORNER FRAME */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute inset-4
                -z-10 border border-sunrise-heading/15
              "
            />

            {/* PROPERTY BRAND */}

            <div>
              <div className="flex items-center gap-4">
                <StudioSymbol
                  className="
                    h-12 w-12 shrink-0
                    text-sunrise-heading
                  "
                />

                <div>
                  <h2
                    className="
                      font-display text-3xl
                      leading-none tracking-tight
                    "
                  >
                    Studio Pointe
                  </h2>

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

              {/* BRAND DIVIDER */}

              <div className="mt-8 flex items-center gap-1">
                <span className="h-[3px] w-12 bg-sunrise-heading" />

                {Array.from({ length: 8 }).map(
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
            </div>

            {/* BRAND CONTENT */}

            <div className="relative py-12">
              <p
                className="
                  mb-5 text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-sunrise-gold
                "
              >
                Hollywood · Los Angeles
              </p>

              <h2
                className="
                  font-display text-[clamp(2.8rem,4.5vw,4.5rem)]
                  leading-[1.04] tracking-[-0.04em]
                "
              >
                A place to belong.

                <span
                  className="
                    mt-2 block font-normal
                    italic text-sunrise-gold
                  "
                >
                  A place to call home.
                </span>
              </h2>

              <p
                className="
                  mt-6 max-w-sm text-sm
                  leading-7 text-sunrise-text
                "
              >
                Stay connected with Studio Pointe Apartments.
                Discover a welcoming community and make
                yourself at home in the heart of Hollywood.
              </p>
            </div>

            {/* ARCHITECTURAL WINDOW DESIGN */}

            <motion.div
              initial={
                reduced ? false : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduced ? 0 : 1,
                delay: reduced ? 0 : 0.3,
              }}
              className="relative"
            >
              <WindowPattern
                className="
                  mx-auto w-full max-w-[280px]
                  text-sunrise-heading/25
                "
              />

              <div
                className="
                  mt-8 flex items-start gap-3
                  border-t border-sunrise-heading/20
                  pt-5
                "
              >
                <MapPin
                  size={18}
                  strokeWidth={1.5}
                  className="mt-0.5 shrink-0"
                />

                <div>
                  <p className="text-xs font-semibold">
                    915 N Wilton Place
                  </p>

                  <p className="mt-1 text-xs text-sunrise-text">
                    Los Angeles, CA 90038
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ============================================
              RIGHT SIDE — LOGIN FORM
          ============================================ */}

          <div
            className="
              relative flex min-w-0 flex-col
              justify-center overflow-hidden
              bg-white p-6
              sm:p-10
              lg:col-span-7 lg:p-14 xl:p-16
            "
          >
            {/* TOP DECORATION */}

            <div
              aria-hidden="true"
              className="
                absolute right-0 top-0
                h-16 w-16
                border-b border-l
                border-sunrise-border
                bg-sunrise-light/50
              "
            />

            <div className="relative mx-auto w-full max-w-md">

              {/* MOBILE PROPERTY BRAND */}

              <div
                className="
                  mb-7 flex items-center gap-3
                  border-b border-sunrise-border
                  pb-6 lg:hidden
                "
              >
                <StudioSymbol
                  className="
                    h-10 w-10
                    text-sunrise-heading
                  "
                />

                <div>
                  <h2 className="font-display text-2xl">
                    Studio Pointe
                  </h2>

                  <p
                    className="
                      text-[9px] uppercase
                      tracking-[0.24em]
                      text-sunrise-gold
                    "
                  >
                    Apartments
                  </p>
                </div>
              </div>

              {/* LOGIN HEADER */}

              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      bg-sunrise-primary
                      text-sunrise-heading
                    "
                  >
                    <KeyRound size={23} strokeWidth={1.5} />
                  </span>

                  <div>
                    <p
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.18em]
                        text-sunrise-gold
                      "
                    >
                      Resident portal
                    </p>

                    <p className="mt-1 text-xs text-sunrise-muted">
                      Secure account access
                    </p>
                  </div>
                </div>

                <h1
                  className="
                    mt-7 font-display
                    text-[clamp(2.8rem,5vw,4.2rem)]
                    leading-[1.02] tracking-[-0.045em]
                  "
                >
                  Welcome

                  <span
                    className="
                      ml-2 font-normal italic
                      text-sunrise-gold
                    "
                  >
                    back.
                  </span>
                </h1>

                <p className="mt-4 text-sm leading-7 text-sunrise-text">
                  Sign in to connect, share, and engage
                  with the Studio Pointe Apartments
                  community.
                </p>
              </div>

              {/* ============================================
                  ERROR ALERT
              ============================================ */}

              {error && (
                <motion.div
                  initial={
                    reduced ? false : { opacity: 0, y: -8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="
                    mt-6 flex items-start gap-3
                    border-l-4 border-red-500
                    bg-red-50 p-4
                    text-xs leading-6 text-red-700
                  "
                >
                  <AlertCircle
                    size={18}
                    className="mt-0.5 shrink-0"
                  />

                  <span>{error}</span>
                </motion.div>
              )}

              {/* ============================================
                  LOGIN FORM
              ============================================ */}

              <form
                onSubmit={handleSubmit}
                aria-busy={loading}
                className="mt-8 space-y-6"
              >
                {/* EMAIL ADDRESS */}

                <div>
                  <label
                    htmlFor="email"
                    className="
                      block text-[10px] font-semibold
                      uppercase tracking-[0.14em]
                      text-sunrise-heading
                    "
                  >
                    Email address
                  </label>

                  <div className="relative mt-2">
                    <Mail
                      size={18}
                      strokeWidth={1.5}
                      className="
                        pointer-events-none absolute
                        left-4 top-1/2
                        -translate-y-1/2
                        text-sunrise-muted
                      "
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* PASSWORD */}

                <div>
                  <label
                    htmlFor="password"
                    className="
                      block text-[10px] font-semibold
                      uppercase tracking-[0.14em]
                      text-sunrise-heading
                    "
                  >
                    Password
                  </label>

                  <div className="relative mt-2">
                    <Lock
                      size={18}
                      strokeWidth={1.5}
                      className="
                        pointer-events-none absolute
                        left-4 top-1/2
                        -translate-y-1/2
                        text-sunrise-muted
                      "
                    />

                    <input
                      id="password"
                      name="password"
                      type={
                        showPassword ? "text" : "password"
                      }
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="••••••••"
                      required
                      className={`${inputClass} pr-14`}
                    />

                    {/* SHOW / HIDE PASSWORD */}

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          (previous) => !previous
                        )
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="
                        absolute right-2 top-1/2
                        flex h-10 w-10
                        -translate-y-1/2
                        items-center justify-center
                        text-sunrise-muted
                        transition-colors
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

                {/* REMEMBER ME */}

                <div className="flex items-center justify-between">
                  <label
                    className="
                      inline-flex cursor-pointer
                      items-center gap-3
                    "
                  >
                    <input
                      type="checkbox"
                      name="remember"
                      checked={formData.remember}
                      onChange={handleChange}
                      className="
                        h-4 w-4 cursor-pointer
                        rounded-none
                        border-sunrise-border
                        accent-sunrise-heading
                        text-sunrise-heading
                        focus:ring-sunrise-accent
                      "
                    />

                    <span className="text-xs text-sunrise-text">
                      Remember me
                    </span>
                  </label>
                </div>

                {/* ============================================
                    SIGN IN BUTTON
                ============================================ */}

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    group relative flex w-full
                    items-center justify-between
                    gap-4 overflow-hidden
                    bg-sunrise-heading
                    p-2 pl-6 text-white
                    transition-colors duration-300
                    hover:bg-sunrise-hover
                    disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  <span
                    className="
                      text-xs font-semibold
                      uppercase tracking-[0.14em]
                    "
                  >
                    {loading ? "Signing in..." : "Sign in"}
                  </span>

                  <span
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      bg-sunrise-primary
                      text-sunrise-heading
                    "
                  >
                    {loading ? (
                      <span
                        className="
                          h-5 w-5 animate-spin
                          rounded-full border-2
                          border-sunrise-heading/20
                          border-t-sunrise-heading
                        "
                      />
                    ) : (
                      <ArrowUpRight
                        size={22}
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
              </form>

              {/* ============================================
                  REGISTER SECTION
              ============================================ */}

              <div className="my-7 flex items-center gap-4">
                <span className="h-px flex-1 bg-sunrise-border" />

                <span
                  className="
                    text-[9px] uppercase
                    tracking-[0.2em]
                    text-sunrise-muted
                  "
                >
                  New to Studio Pointe?
                </span>

                <span className="h-px flex-1 bg-sunrise-border" />
              </div>

              <Link
                to="/register"
                state={{ from: location.state?.from }}
                className="
                  group flex min-h-14 w-full
                  items-center justify-between
                  gap-4 border border-sunrise-border
                  bg-sunrise-background px-5
                  text-xs font-semibold
                  text-sunrise-heading
                  transition-all duration-300
                  hover:border-sunrise-heading
                  hover:bg-sunrise-primary
                "
              >
                Create an account

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>

              {/* BOTTOM BRANDING */}

              <div
                className="
                  mt-8 flex items-center
                  justify-center gap-2
                  border-t border-sunrise-line pt-5
                "
              >
                <Building2
                  size={15}
                  strokeWidth={1.5}
                  className="text-sunrise-gold"
                />

                <p
                  className="
                    text-[9px] font-medium uppercase
                    tracking-[0.18em]
                    text-sunrise-muted
                  "
                >
                  Studio Pointe Apartments
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM PROPERTY CAPTION */}

        <div
          className="
            mt-5 flex flex-wrap items-center
            justify-between gap-3
            text-[9px] uppercase
            tracking-[0.15em]
            text-sunrise-muted
          "
        >
          <span>Comfortable living. Connected community.</span>

          <span>Hollywood, California</span>
        </div>
      </div>
    </main>
  );
}
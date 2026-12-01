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
  User,
  Mail,
  Lock,
  ArrowUpRight,
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  UserPlus,
  Building2,
  MapPin,
  Heart,
  BookOpen,
  MessageCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

const initialForm = {
  name: "",
  email: "",
  password: "",
  password_confirmation: "",
};

// ============================================
// COMMUNITY BENEFITS
// ============================================

const benefits = [
  {
    icon: Heart,
    title: "Save your favorites",
    description: "Keep everything you love in one place.",
  },
  {
    icon: BookOpen,
    title: "Discover community stories",
    description: "Stay connected with our latest articles.",
  },
  {
    icon: MessageCircle,
    title: "Share your thoughts",
    description: "Be part of the conversation.",
  },
];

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
      <rect
        x="1"
        y="1"
        width="338"
        height="258"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <rect
        x="14"
        y="14"
        width="312"
        height="232"
        stroke="currentColor"
      />

      <path
        d="M170 14V246 M14 130H326"
        stroke="currentColor"
        strokeWidth="1.5"
      />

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
// BALCONY GRILL PATTERN
// ============================================

function GrillPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="298"
        height="98"
        stroke="currentColor"
      />

      {Array.from({ length: 19 }).map((_, index) => (
        <path
          key={index}
          d={`M${6 + index * 16} 0V100`}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}

      <path
        d="M0 12H300 M0 88H300"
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
      />
    </svg>
  );
}

// ============================================
// REUSABLE INPUT FIELD
// ============================================

function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  autoComplete,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
}) {
  const errorMessage = Array.isArray(error)
    ? error[0]
    : error;

  return (
    <div className="min-w-0">
      <label
        htmlFor={name}
        className="
          block text-[10px] font-semibold
          uppercase tracking-[0.14em]
          text-sunrise-heading
        "
      >
        {label}
        <span className="ml-1 text-sunrise-gold">*</span>
      </label>

      <div className="relative mt-2">
        <Icon
          size={18}
          strokeWidth={1.5}
          className="
            pointer-events-none absolute
            left-4 top-1/2 -translate-y-1/2
            text-sunrise-muted
          "
        />

        <input
          id={name}
          name={name}
          type={
            isPassword
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          minLength={name === "password" ? 8 : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${name}-error` : undefined
          }
          className={`
            h-14 w-full min-w-0
            border bg-sunrise-background
            pl-12 text-sm text-sunrise-heading
            outline-none transition-all duration-300
            placeholder:text-sunrise-muted
            focus:bg-white focus:ring-2

            ${isPassword ? "pr-14" : "pr-4"}

            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-sunrise-border focus:border-sunrise-gold focus:ring-sunrise-accent/20"
            }
          `}
        />

        {/* PASSWORD VISIBILITY */}

        {isPassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={
              showPassword
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
            className="
              absolute right-2 top-1/2
              flex h-10 w-10
              -translate-y-1/2
              items-center justify-center
              text-sunrise-muted
              transition-colors duration-300
              hover:bg-sunrise-light
              hover:text-sunrise-heading
            "
          >
            {showPassword ? (
              <EyeOff size={18} strokeWidth={1.5} />
            ) : (
              <Eye size={18} strokeWidth={1.5} />
            )}
          </button>
        )}
      </div>

      {/* FIELD VALIDATION ERROR */}

      {errorMessage && (
        <p
          id={`${name}-error`}
          className="
            mt-2 flex items-start gap-1.5
            text-xs leading-5 text-red-600
          "
        >
          <AlertCircle
            size={13}
            className="mt-0.5 shrink-0"
          />

          {errorMessage}
        </p>
      )}
    </div>
  );
}

// ============================================
// MAIN REGISTER COMPONENT
// ============================================

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const { register } = useAuth();

  const reduced = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const from = location.state?.from?.pathname || "/";

  // ============================================
  // HANDLE INPUT CHANGE
  // ============================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: null,
      general: null,

      ...(name === "password"
        ? { password_confirmation: null }
        : {}),
    }));
  };

  // ============================================
  // HANDLE REGISTRATION
  // ============================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setErrors({});

    // CLIENT-SIDE VALIDATION

    const validationErrors = {};

    if (!formData.name.trim()) {
      validationErrors.name = [
        "Please enter your full name.",
      ];
    }

    if (!formData.email.trim()) {
      validationErrors.email = [
        "Please enter your email address.",
      ];
    }

    if (formData.password.length < 8) {
      validationErrors.password = [
        "Password must be at least 8 characters.",
      ];
    }

    if (
      formData.password !==
      formData.password_confirmation
    ) {
      validationErrors.password_confirmation = [
        "Passwords do not match.",
      ];
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      await register({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
      });

      navigate(from, {
        replace: true,
      });
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErrors({
          general: [
            err.response?.data?.message ||
              "Registration failed. Please try again.",
          ],
        });
      }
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
          BACKGROUND ARCHITECTURAL PATTERNS
      ============================================ */}

      <WindowPattern
        className="
          absolute -right-32 -top-24
          -z-10 hidden w-[500px]
          text-sunrise-accent/15 lg:block
        "
      />

      <WindowPattern
        className="
          absolute -bottom-32 -left-32
          -z-10 hidden w-[450px]
          text-sunrise-accent/10 lg:block
        "
      />

      {/* BACKGROUND TEXT */}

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

        {/* ============================================
            BACK TO HOME
        ============================================ */}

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
              tracking-wider
              transition-colors
              hover:text-sunrise-gold
            "
          >
            <span
              className="
                flex h-9 w-9 items-center
                justify-center
                border border-sunrise-border
                bg-white
                transition-colors duration-300
                group-hover:bg-sunrise-primary
              "
            >
              <ArrowLeft size={17} strokeWidth={1.5} />
            </span>

            Back to home
          </Link>
        </motion.div>

        {/* ============================================
            MAIN REGISTER CONTAINER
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
            bg-white lg:grid-cols-12
          "
        >
          {/* ============================================
              LEFT SIDE — PROPERTY BRANDING
          ============================================ */}

          <aside
            className="
              relative isolate hidden
              flex-col justify-between
              overflow-hidden
              bg-sunrise-primary p-10
              lg:col-span-5 lg:flex xl:p-12
            "
          >
            {/* ARCHITECTURAL BORDER */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-4 -z-10
                border border-sunrise-heading/15
              "
            />

            <WindowPattern
              className="
                absolute -right-24 -top-24
                -z-10 w-80
                text-sunrise-heading/[0.06]
              "
            />

            {/* STUDIO POINTE BRAND */}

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

              {/* ARCHITECTURAL DIVIDER */}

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

            {/* INTRODUCTION CONTENT */}

            <div className="py-10">
              <p
                className="
                  mb-5 text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-sunrise-gold
                "
              >
                A new beginning
              </p>

              <h2
                className="
                  font-display
                  text-[clamp(2.8rem,4.2vw,4.3rem)]
                  leading-[1.02]
                  tracking-[-0.045em]
                "
              >
                Good things
                <br />
                begin here.

                <span
                  className="
                    mt-3 block font-normal
                    italic text-sunrise-gold
                  "
                >
                  Make yourself at home.
                </span>
              </h2>

              <p
                className="
                  mt-6 max-w-sm text-sm
                  leading-7 text-sunrise-text
                "
              >
                Become part of the Studio Pointe Apartments
                community. Discover stories, save your
                favorites, and stay connected with the
                place you call home.
              </p>

              {/* ============================================
                  COMMUNITY BENEFITS
              ============================================ */}

              <div
                className="
                  mt-8 space-y-5
                  border-t border-sunrise-heading/15
                  pt-7
                "
              >
                {benefits.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={
                        reduced
                          ? false
                          : { opacity: 0, x: -15 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: reduced ? 0 : 0.6,
                        delay: reduced ? 0 : 0.2 + index * 0.1,
                        ease: EASE,
                      }}
                      className="flex items-start gap-4"
                    >
                      <span
                        className="
                          flex h-11 w-11 shrink-0
                          items-center justify-center
                          border border-sunrise-heading/20
                          bg-white/25
                          text-sunrise-heading
                        "
                      >
                        <Icon size={20} strokeWidth={1.5} />
                      </span>

                      <div>
                        <h3 className="text-xs font-semibold">
                          {item.title}
                        </h3>

                        <p
                          className="
                            mt-1 text-[11px]
                            leading-5 text-sunrise-text
                          "
                        >
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* BALCONY GRILL DESIGN */}

            <div>
              <GrillPattern
                className="
                  w-full text-sunrise-heading/25
                "
              />

              {/* PROPERTY ADDRESS */}

              <div
                className="
                  mt-7 flex items-start gap-3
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
            </div>
          </aside>

          {/* ============================================
              RIGHT SIDE — REGISTER FORM
          ============================================ */}

          <div
            className="
              relative flex min-w-0 flex-col
              justify-center overflow-hidden
              bg-white p-6
              sm:p-10 lg:col-span-7
              lg:p-12 xl:p-16
            "
          >
            {/* CORNER DECORATION */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                right-0 top-0 h-16 w-16
                border-b border-l
                border-sunrise-border
                bg-sunrise-light/50
              "
            />

            <div className="relative mx-auto w-full max-w-md">

              {/* MOBILE BRANDING */}

              <div
                className="
                  mb-7 flex items-center gap-3
                  border-b border-sunrise-border
                  pb-6 lg:hidden
                "
              >
                <StudioSymbol
                  className="
                    h-10 w-10 shrink-0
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

              {/* ============================================
                  REGISTRATION HEADER
              ============================================ */}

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
                    <UserPlus size={23} strokeWidth={1.5} />
                  </span>

                  <div>
                    <p
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.18em]
                        text-sunrise-gold
                      "
                    >
                      Community registration
                    </p>

                    <p className="mt-1 text-xs text-sunrise-muted">
                      Join Studio Pointe
                    </p>
                  </div>
                </div>

                <h1
                  className="
                    mt-7 font-display
                    text-[clamp(2.8rem,5vw,4.2rem)]
                    leading-[1.02]
                    tracking-[-0.045em]
                  "
                >
                  Create your

                  <span
                    className="
                      block font-normal italic
                      text-sunrise-gold
                    "
                  >
                    account.
                  </span>
                </h1>

                <p
                  className="
                    mt-4 text-sm leading-7
                    text-sunrise-text
                  "
                >
                  Your Studio Pointe experience starts here.
                  Create an account to save favorites, like
                  articles, and share your thoughts.
                </p>

                <div className="mt-5 flex items-center gap-1">
                  <span className="h-[3px] w-12 bg-sunrise-heading" />

                  {Array.from({ length: 7 }).map((_, index) => (
                    <span
                      key={index}
                      className="h-[3px] w-1 bg-sunrise-accent"
                    />
                  ))}
                </div>
              </div>

              {/* ============================================
                  GENERAL ERROR ALERT
              ============================================ */}

              {errors.general && (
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

                  <span>
                    {Array.isArray(errors.general)
                      ? errors.general[0]
                      : errors.general}
                  </span>
                </motion.div>
              )}

              {/* ============================================
                  REGISTER FORM
              ============================================ */}

              <form
                onSubmit={handleSubmit}
                aria-busy={loading}
                className="mt-8 space-y-5"
              >
                {/* FULL NAME */}

                <InputField
                  label="Full name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  icon={User}
                  error={errors.name}
                  autoComplete="name"
                />

                {/* EMAIL ADDRESS */}

                <InputField
                  label="Email address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  icon={Mail}
                  error={errors.email}
                  autoComplete="email"
                />

                {/* PASSWORD */}

                <InputField
                  label="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  icon={Lock}
                  error={errors.password}
                  autoComplete="new-password"
                  isPassword
                  showPassword={showPassword}
                  onTogglePassword={() =>
                    setShowPassword((previous) => !previous)
                  }
                />

                {/* CONFIRM PASSWORD */}

                <InputField
                  label="Confirm password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  icon={Lock}
                  error={errors.password_confirmation}
                  autoComplete="new-password"
                  isPassword
                  showPassword={showConfirmPassword}
                  onTogglePassword={() =>
                    setShowConfirmPassword(
                      (previous) => !previous
                    )
                  }
                />

                {/* ============================================
                    CREATE ACCOUNT BUTTON
                ============================================ */}

                <div className="pt-3">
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
                      {loading
                        ? "Creating account..."
                        : "Create account"}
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
                </div>
              </form>

              {/* ============================================
                  LOGIN LINK
              ============================================ */}

              <div className="my-7 flex items-center gap-4">
                <span className="h-px flex-1 bg-sunrise-border" />

                <span
                  className="
                    text-center text-[9px]
                    uppercase tracking-[0.18em]
                    text-sunrise-muted
                  "
                >
                  Already have an account?
                </span>

                <span className="h-px flex-1 bg-sunrise-border" />
              </div>

              <Link
                to="/login"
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
                Sign in to your account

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

              {/* ============================================
                  BOTTOM BRANDING
              ============================================ */}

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

        {/* ============================================
            BOTTOM PROPERTY CAPTION
        ============================================ */}

        <div
          className="
            mt-5 flex flex-wrap items-center
            justify-between gap-3
            text-[9px] uppercase
            tracking-[0.15em] text-sunrise-muted
          "
        >
          <span>
            Comfortable living. Connected community.
          </span>

          <span>Hollywood, California</span>
        </div>
      </div>
    </main>
  );
}
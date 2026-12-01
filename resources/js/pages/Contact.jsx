import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  AlertCircle,
  Send,
  CalendarDays,
  Building2,
} from "lucide-react";

import { api } from "../services/api";
import propertyImage from "../../images/2.webp";

// ============================================
// PROPERTY INFORMATION
// ============================================

const ADDRESS = "915 N Wilton Pl, Los Angeles, CA 90038";

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "Schedule a Tour",
  message: "",
};

const contacts = [
  {
    icon: MapPin,
    label: "Our address",
    value: "915 N Wilton Place",
    detail: "Los Angeles, CA 90038",
    href: MAP_URL,
    action: "Get directions",
    external: true,
  },
  {
    icon: Phone,
    label: "Give us a call",
    value: "(323) 461-1504",
    detail: "Connect with our leasing team.",
    href: "tel:+13234611504",
    action: "Call now",
  },
  {
    icon: Mail,
    label: "Send us an email",
    value: "studiopointe@excelresidential.com",
    detail: "We are happy to help.",
    href: "mailto:studiopointe@excelresidential.com",
    action: "Email us",
  },
];

const EASE = [0.22, 1, 0.36, 1];

// ============================================
// INPUT STYLING
// ============================================

const fieldClass = `
  w-full min-w-0
  border border-sunrise-border
  bg-sunrise-background
  px-4 py-3.5 text-sm
  text-sunrise-heading outline-none
  transition-all duration-300
  placeholder:text-sunrise-muted
  focus:border-sunrise-gold
  focus:bg-white
  focus:ring-2 focus:ring-sunrise-accent/20
`;

const labelClass = `
  mb-2 block text-[11px]
  font-medium text-sunrise-heading
`;

// ============================================
// REVEAL ANIMATION
// ============================================

function Reveal({
  children,
  className = "",
  delay = 0,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={
        reduced ? false : { opacity: 0, y: 25 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduced ? 0 : 0.8,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================
// BALCONY INSPIRED SVG
// ============================================

function GrillPattern({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="298"
        height="118"
        stroke="currentColor"
      />

      {Array.from({ length: 19 }).map((_, index) => (
        <path
          key={index}
          d={`M${6 + index * 16} 0V120`}
          stroke="currentColor"
        />
      ))}

      <path
        d="M0 12H300 M0 108H300"
        stroke="currentColor"
        strokeWidth="2"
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
      viewBox="0 0 240 300"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="238"
        height="298"
        stroke="currentColor"
      />

      <rect
        x="12"
        y="12"
        width="216"
        height="276"
        stroke="currentColor"
      />

      <path
        d="M120 12V288 M12 150H228"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M40 12V288 M200 12V288"
        stroke="currentColor"
      />
    </svg>
  );
}

// ============================================
// FORM FIELD
// ============================================

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  autoComplete,
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={name} className={labelClass}>
        {label}

        {required && (
          <span className="ml-1 text-sunrise-gold">
            *
          </span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={fieldClass}
      />
    </div>
  );
}

// ============================================
// CONTACT INFORMATION ROW
// ============================================

function ContactItem({ item, index }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={
        item.external
          ? "noopener noreferrer"
          : undefined
      }
      className="
        group relative block
        border-b border-sunrise-heading/15
        py-6 transition-colors duration-300
      "
    >
      <div className="flex items-start gap-4">
        <div
          className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            border border-sunrise-heading/20
            text-sunrise-heading
            transition-all duration-300
            group-hover:border-sunrise-heading
            group-hover:bg-sunrise-heading
            group-hover:text-white
          "
        >
          <Icon size={21} strokeWidth={1.5} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.15em]
                text-sunrise-gold
              "
            >
              {item.label}
            </p>

            <span className="text-[10px] text-sunrise-gold">
              0{index + 1}
            </span>
          </div>

          <h3
            className="
              mt-2 break-words
              text-sm font-semibold
              leading-relaxed
              [overflow-wrap:anywhere]
            "
          >
            {item.value}
          </h3>

          <p className="mt-1 text-xs leading-6 text-sunrise-text">
            {item.detail}
          </p>

          <span
            className="
              mt-3 inline-flex items-center gap-2
              text-[11px] font-medium
              text-sunrise-heading
            "
          >
            {item.action}

            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
              className="
                transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </span>
        </div>
      </div>
    </a>
  );
}

// ============================================
// MAIN CONTACT PAGE
// ============================================

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);

  const reduced = useReducedMotion();

  const update = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const scrollToForm = () => {
    document
      .getElementById("contact-form")
      ?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
  };

  // ============================================
  // FORM SUBMISSION
  // ============================================

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setFeedback("");
    setSuccess(false);

    try {
      const response = await api.post(
        "/api/inquiries",
        form
      );

      const payload = response.data ?? response;

      if (
        payload.success === false ||
        payload.status === "failed"
      ) {
        setFeedback(
          payload.message ||
            "Unable to send your inquiry."
        );

        return;
      }

      setSuccess(true);

      setFeedback(
        payload.message ||
          "Thank you! Your inquiry has been received."
      );

      setForm({ ...initialForm });
    } catch (error) {
      const status = error.response?.status;
      const data = error.response?.data;

      if (status === 419) {
        setFeedback(
          "Your session has expired. Please refresh and try again."
        );
      } else if (status === 422) {
        setFeedback(
          Object.values(data?.errors || {})[0]?.[0] ||
            data?.message ||
            "Please check your information."
        );
      } else if (status === 429) {
        setFeedback(
          "Too many requests. Please try again later."
        );
      } else if (status === 500) {
        setFeedback(
          "Our inquiry service encountered an error. Please try again."
        );
      } else {
        setFeedback(
          data?.message ||
            "Unable to send your message. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="
        min-h-screen overflow-hidden
        bg-sunrise-background
        text-sunrise-heading
      "
    >
      {/* ============================================
          01 / CONTACT HERO SECTION
      ============================================ */}

      <section
        className="
          relative isolate overflow-hidden
          px-5 pb-12 pt-28
          sm:px-8 sm:pt-32
          lg:px-10 lg:pb-20 lg:pt-36
        "
      >
        {/* BACKGROUND TEXT */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-10 left-0 -z-10
            select-none whitespace-nowrap
            font-display
            text-[clamp(8rem,25vw,24rem)]
            leading-none tracking-[-0.08em]
            text-sunrise-heading/[0.025]
          "
        >
          Contact
        </span>

        <WindowPattern
          className="
            absolute -right-20 -top-16 -z-10
            w-80 text-sunrise-gold/15
          "
        />

        <div className="mx-auto max-w-7xl">
          {/* TOP INFORMATION BAR */}

          <Reveal>
            <div
              className="
                flex flex-wrap items-center
                justify-between gap-4
                border-b border-sunrise-border
                pb-5
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-10 w-10 items-center
                    justify-center bg-sunrise-primary
                  "
                >
                  <Building2
                    size={20}
                    strokeWidth={1.5}
                  />
                </div>

                <span
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.2em]
                  "
                >
                  Studio Pointe Apartments
                </span>
              </div>

              <span
                className="
                  hidden text-[10px] uppercase
                  tracking-widest text-sunrise-muted
                  sm:block
                "
              >
                Hollywood / Los Angeles
              </span>
            </div>
          </Reveal>

          {/* HERO GRID */}

          <div
            className="
              mt-10 grid items-center gap-10
              lg:mt-14 lg:grid-cols-12 lg:gap-20
            "
          >
            {/* HERO TEXT */}

            <div className="lg:col-span-7">
              <Reveal>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-sunrise-gold" />

                  <p
                    className="
                      text-[10px] font-semibold
                      uppercase tracking-[0.2em]
                      text-sunrise-gold
                    "
                  >
                    Your next chapter
                  </p>
                </div>
              </Reveal>

              <h1
                className="
                  font-display
                  text-[clamp(3.5rem,7vw,6.5rem)]
                  leading-[0.98]
                  tracking-[-0.055em]
                "
              >
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={
                      reduced ? false : { y: "110%" }
                    }
                    animate={{ y: 0 }}
                    transition={{
                      duration: reduced ? 0 : 1,
                      ease: EASE,
                    }}
                    className="block"
                  >
                    Home begins
                  </motion.span>
                </span>

                <span className="block overflow-hidden pb-3">
                  <motion.span
                    initial={
                      reduced ? false : { y: "110%" }
                    }
                    animate={{ y: 0 }}
                    transition={{
                      duration: reduced ? 0 : 1,
                      delay: reduced ? 0 : 0.15,
                      ease: EASE,
                    }}
                    className="
                      block italic text-sunrise-gold
                    "
                  >
                    with a hello.
                  </motion.span>
                </span>
              </h1>

              <Reveal delay={0.2}>
                <p
                  className="
                    mt-5 max-w-lg text-sm
                    leading-8 text-sunrise-text
                    sm:text-base
                  "
                >
                  Discover comfortable apartment living in
                  the heart of Hollywood. Whether you are
                  exploring availability, planning a tour,
                  or simply have a question, we would love
                  to hear from you.
                </p>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className="
                    group mt-7 inline-flex items-center
                    justify-between gap-8
                    bg-sunrise-primary px-6 py-4
                    text-xs font-semibold
                    transition-colors duration-300
                    hover:bg-sunrise-heading
                    hover:text-white
                  "
                >
                  Schedule a tour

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
              </Reveal>
            </div>

            {/* SMALL PROPERTY IMAGE */}

            <Reveal
              delay={0.15}
              className="lg:col-span-5"
            >
              <div className="relative pb-5 pl-5">
                {/* OFFSET YELLOW FRAME */}

                <div
                  aria-hidden="true"
                  className="
                    absolute bottom-0 left-0
                    right-8 top-8
                    bg-sunrise-primary
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    absolute bottom-2 left-2
                    right-2 top-2
                    border border-sunrise-heading/20
                  "
                />

                {/* IMAGE */}

                <div
                  className="
                    group relative overflow-hidden
                    border-4 border-white
                    bg-white
                  "
                >
                  <img
                    src={propertyImage}
                    alt="Studio Pointe Apartments exterior"
                    className="
                      h-[260px] w-full object-cover
                      transition-transform duration-1000
                      motion-safe:group-hover:scale-105
                      sm:h-[330px] lg:h-[360px]
                    "
                  />

                  <span
                    className="
                      absolute left-3 top-3
                      bg-white px-3 py-2
                      text-[10px] font-semibold
                      uppercase tracking-wider
                    "
                  >
                    Studio Pointe
                  </span>
                </div>

                {/* ADDRESS CAPTION */}

                <div
                  className="
                    relative flex items-center
                    justify-between gap-3
                    bg-sunrise-heading px-4 py-4
                    text-white
                  "
                >
                  <div>
                    <p className="text-sm font-medium">
                      915 N Wilton Place
                    </p>

                    <p
                      className="
                        mt-1 text-[10px]
                        text-white/60
                      "
                    >
                      Los Angeles, California
                    </p>
                  </div>

                  <a
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View property location"
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      bg-sunrise-primary
                      text-sunrise-heading
                      transition-colors hover:bg-white
                    "
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </div>

                <GrillPattern
                  className="
                    absolute -bottom-3 -right-3
                    w-28 text-sunrise-gold/60
                  "
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================
          02 / CONTACT FORM SECTION
      ============================================ */}

      <section
        id="contact-form"
        className="
          scroll-mt-24 bg-white
          px-5 py-14 sm:px-8
          lg:px-10 lg:py-24
        "
      >
        <div
          className="
            mx-auto grid max-w-7xl
            items-stretch gap-5
            lg:grid-cols-12 lg:gap-0
          "
        >
          {/* CONTACT FORM
              FIRST ON MOBILE */}

          <Reveal
            className="
              min-w-0 border
              border-sunrise-border
              bg-white p-6
              sm:p-9 lg:col-span-7 lg:p-12
            "
          >
            {/* FORM HEADER */}

            <div className="mb-9">
              <div className="flex items-center justify-between gap-4">
                <p
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.2em]
                    text-sunrise-gold
                  "
                >
                  01 / Leasing inquiry
                </p>

                <div
                  className="
                    flex h-12 w-12 shrink-0
                    items-center justify-center
                    bg-sunrise-primary
                  "
                >
                  <Send size={22} strokeWidth={1.5} />
                </div>
              </div>

              <h2
                className="
                  mt-4 font-display text-4xl
                  tracking-tight sm:text-5xl
                "
              >
                Let's connect.
              </h2>

              <p className="mt-3 text-sm leading-7 text-sunrise-text">
                Complete the form below and our leasing
                team will get in touch with you.
              </p>

              <div className="mt-6 flex items-center gap-1">
                <span className="h-[3px] w-12 bg-sunrise-heading" />

                {Array.from({ length: 7 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-[3px] w-1 bg-sunrise-accent"
                  />
                ))}
              </div>
            </div>

            {/* FORM */}

            <form
              onSubmit={submit}
              aria-busy={loading}
              className="space-y-6"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Full name"
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />

                <Field
                  label="Email address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Phone number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update}
                  placeholder="Your phone number"
                  autoComplete="tel"
                />

                <div className="min-w-0">
                  <label
                    htmlFor="subject"
                    className={labelClass}
                  >
                    Interested in
                  </label>

                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={update}
                    className={`${fieldClass} cursor-pointer`}
                  >
                    <option value="Schedule a Tour">
                      Schedule a Tour
                    </option>

                    <option value="Availability Inquiry">
                      Availability Inquiry
                    </option>

                    <option value="General Inquiry">
                      General Inquiry
                    </option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}

              <div>
                <label
                  htmlFor="message"
                  className={labelClass}
                >
                  Your message

                  <span className="ml-1 text-sunrise-gold">
                    *
                  </span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  className={`
                    ${fieldClass}
                    resize-y leading-7
                  `}
                />
              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="
                  group flex w-full items-center
                  justify-between gap-4
                  bg-sunrise-heading p-2 pl-6
                  text-sm font-medium text-white
                  transition-all duration-300
                  hover:bg-sunrise-hover
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {loading
                  ? "Sending inquiry..."
                  : "Send your inquiry"}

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

              {/* FORM FEEDBACK */}

              {feedback && (
                <motion.div
                  initial={
                    reduced
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className={`
                    flex items-start gap-3
                    border-l-4 p-4
                    text-sm leading-6
                    ${
                      success
                        ? "border-green-600 bg-green-50 text-green-800"
                        : "border-red-600 bg-red-50 text-red-700"
                    }
                  `}
                >
                  {success ? (
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <AlertCircle
                      size={20}
                      className="mt-0.5 shrink-0"
                    />
                  )}

                  <p>{feedback}</p>
                </motion.div>
              )}

              <p className="text-xs leading-6 text-sunrise-muted">
                Your information will be used to respond
                to your inquiry.
              </p>
            </form>
          </Reveal>

          {/* ============================================
              CONTACT INFORMATION PANEL
          ============================================ */}

          <Reveal
            delay={0.1}
            className="
              relative min-w-0 overflow-hidden
              bg-sunrise-primary
              p-6 sm:p-9
              lg:col-span-5 lg:p-12
            "
          >
            {/* DECORATIVE SVG */}

            <WindowPattern
              className="
                absolute -right-16 -top-20
                w-64 text-sunrise-heading/10
              "
            />

            <div className="relative">
              <p
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.2em]
                  text-sunrise-gold
                "
              >
                02 / Contact information
              </p>

              <h2
                className="
                  mt-4 font-display text-4xl
                  leading-tight tracking-tight
                  sm:text-5xl
                "
              >
                Here for you.
                <span className="block italic">
                  Every step.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-sunrise-text">
                Reach out to our leasing office and let us
                help you find your next home.
              </p>

              {/* CONTACT DETAILS */}

              <div className="mt-5 border-t border-sunrise-heading/15">
                {contacts.map((item, index) => (
                  <ContactItem
                    key={item.label}
                    item={item}
                    index={index}
                  />
                ))}
              </div>

              {/* TOUR CTA */}

              <div
                className="
                  mt-7 flex items-start gap-4
                  border border-sunrise-heading/15
                  bg-white/40 p-5
                "
              >
                <CalendarDays
                  size={24}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0"
                />

                <div>
                  <h3 className="font-display text-xl">
                    Come see us.
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-sunrise-text">
                    Arrange a personal visit and explore
                    Studio Pointe Apartments.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setForm((previous) => ({
                        ...previous,
                        subject: "Schedule a Tour",
                      }));

                      scrollToForm();
                    }}
                    className="
                      mt-3 inline-flex items-center gap-2
                      border-b border-sunrise-heading/40
                      pb-1 text-xs font-semibold
                    "
                  >
                    Arrange a tour

                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>

              <GrillPattern
                className="
                  mt-8 w-full
                  text-sunrise-heading/20
                "
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================
          03 / LOCATION CTA
      ============================================ */}

      <section
        className="
          relative isolate overflow-hidden
          bg-sunrise-background
          px-5 py-12 sm:px-8
          lg:px-10 lg:py-20
        "
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div
              className="
                relative grid items-center gap-7
                overflow-hidden
                border border-sunrise-border
                bg-white p-7 sm:p-10
                lg:grid-cols-12 lg:p-12
              "
            >
              <GrillPattern
                className="
                  absolute -bottom-12 -right-10
                  w-64 text-sunrise-accent/25
                "
              />

              <div className="relative lg:col-span-8">
                <p
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-[0.2em]
                    text-sunrise-gold
                  "
                >
                  03 / Our neighborhood
                </p>

                <h2
                  className="
                    mt-4 font-display text-3xl
                    tracking-tight sm:text-5xl
                  "
                >
                  Hollywood is calling.
                </h2>

                <div className="mt-4 flex items-start gap-3">
                  <MapPin
                    size={20}
                    strokeWidth={1.5}
                    className="shrink-0 text-sunrise-gold"
                  />

                  <p className="text-sm leading-7 text-sunrise-text">
                    {ADDRESS}
                  </p>
                </div>
              </div>

              <div className="relative lg:col-span-4 lg:justify-self-end">
                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group inline-flex items-center
                    justify-between gap-7
                    bg-sunrise-primary
                    px-6 py-4
                    text-xs font-semibold
                    transition-colors duration-300
                    hover:bg-sunrise-heading
                    hover:text-white
                  "
                >
                  Get directions

                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="
                      transition-transform duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
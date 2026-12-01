import { useEffect, useState } from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  LayoutDashboard,
  FileText,
  Mail,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  Home,
  KeyRound,
  Users,
  Building2,
  ShieldCheck,
  ChevronRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";
import { api } from "../services/api";

// ==========================================
// NAVIGATION LINKS
// ==========================================

const links = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Manage Blogs",
    path: "/admin/blogs",
    icon: FileText,
  },
  {
    name: "Email History",
    path: "/admin/emails",
    icon: Mail,
  },
  {
    name: "Email Recipients",
    path: "/admin/email-recipients",
    icon: Users,
  },
  {
    name: "Change Password",
    path: "/admin/change-password",
    icon: KeyRound,
  },
];

// ==========================================
// STUDIO POINTE LOGO
// ==========================================

function StudioPointeLogo({ small = false }) {
  return (
    <div className="flex items-center gap-3">

      <div
        className={`flex shrink-0 items-center justify-center border border-sunrise-heading/20 bg-sunrise-primary ${
          small ? "h-10 w-10" : "h-12 w-12"
        }`}
      >
        <Building2
          size={small ? 23 : 28}
          strokeWidth={1.4}
          className="text-sunrise-accent"
        />
      </div>

      <div>
        <p
          className={`font-display leading-none tracking-tight text-sunrise-heading ${
            small ? "text-xl" : "text-[23px]"
          }`}
        >
          Studio Pointe
        </p>

        <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-sunrise-accent">
          Apartments
        </p>
      </div>

    </div>
  );
}

// ==========================================
// ADMIN LAYOUT
// ==========================================

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  // ==========================================
  // CURRENT PAGE TITLE
  // ==========================================

  const currentPage =
    links.find(
      (item) =>
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
    )?.name || "Administration";

  // ==========================================
  // CLOSE MOBILE MENU ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ==========================================
  // ESCAPE KEY
  // ==========================================

  useEffect(() => {
    if (!mobileOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [mobileOpen]);

  // ==========================================
  // ADMIN LOGOUT
  // ==========================================

  const logout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await api.post("/api/admin/logout");

      navigate("/admin/login", {
        replace: true,
      });
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/admin/login", {
          replace: true,
        });
        return;
      }

      setLogoutError(
        error.response?.data?.message ||
          "Unable to log out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-sunrise-background text-sunrise-heading">

      {/* =====================================
          MOBILE HEADER
      ===================================== */}

      <header className="sticky top-0 z-40 flex h-[76px] items-center justify-between border-b border-sunrise-border bg-sunrise-background/95 px-5 backdrop-blur-xl lg:hidden">

        <StudioPointeLogo small />

        <button
          type="button"
          aria-label={
            mobileOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="admin-sidebar"
          onClick={() =>
            setMobileOpen((previous) => !previous)
          }
          className="flex h-11 w-11 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface text-sunrise-heading transition-colors hover:bg-sunrise-light"
        >
          {mobileOpen ? (
            <X size={23} strokeWidth={1.7} />
          ) : (
            <Menu size={23} strokeWidth={1.7} />
          )}
        </button>

      </header>

      {/* =====================================
          MOBILE OVERLAY
      ===================================== */}

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-sunrise-button/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* =====================================
          SIDEBAR
      ===================================== */}

      <aside
        id="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[85vw] flex-col overflow-hidden border-r border-sunrise-border bg-sunrise-surface transition-transform duration-300 motion-reduce:transition-none lg:visible lg:max-w-none lg:translate-x-0 ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full"
        }`}
      >

        {/* SIDEBAR BRAND */}

        <div className="relative overflow-hidden border-b border-sunrise-border/70 bg-sunrise-primary px-6 pb-7 pt-8">

          {/* ARCHITECTURAL WINDOW PATTERN */}

          <svg
            viewBox="0 0 300 300"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-64 w-64 text-sunrise-accent/20"
          >
            {Array.from({ length: 10 }).map(
              (_, index) => (
                <path key={index} d={`M${15 + index * 28} 15V285 M15 ${15 + index * 28}H285`} stroke="currentColor" strokeWidth="0.8" />
              )
            )}
          </svg>

          <div className="relative">
            <StudioPointeLogo />

            <div className="mt-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sunrise-accent" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-text">
                Administration
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setMobileOpen(false)}
            className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-sunrise-text hover:bg-sunrise-light lg:hidden"
          >
            <X size={15} />
          </button>

        </div>

        {/* =====================================
            NAVIGATION
        ===================================== */}

        <div className="flex-1 overflow-y-auto px-4 py-7">

          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
            Workspace
          </p>

          <nav
            aria-label="Admin navigation"
            className="space-y-1.5"
          >

            {links.map(({ name, path, icon: Icon }) => (

              <NavLink
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `group relative flex min-h-[52px] items-center gap-3 overflow-hidden rounded-none px-3.5 py-3 text-[13px] font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-sunrise-button text-white shadow-none"
                      : "text-sunrise-text hover:bg-sunrise-background hover:text-sunrise-heading"
                  }`
                }
              >

                {({ isActive }) => (
                  <>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-none transition-colors ${
                        isActive
                          ? "bg-sunrise-surface/10 text-sunrise-primary"
                          : "bg-sunrise-background text-sunrise-accent group-hover:bg-sunrise-light"
                      }`}
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                      />
                    </span>

                    <span className="flex-1">
                      {name}
                    </span>

                    {isActive && (
                      <ChevronRight
                        size={15}
                        strokeWidth={1.6}
                        className="shrink-0 text-white/60"
                      />
                    )}

                  </>
                )}

              </NavLink>

            ))}

          </nav>

          {/* =====================================
              WEBSITE LINK
          ===================================== */}

          <div className="mt-8 border-t border-sunrise-border/60 pt-7">

            <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
              Property
            </p>

            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className="group flex items-center gap-3 rounded-none border border-transparent px-3.5 py-3 text-[13px] font-medium text-sunrise-text transition-all hover:border-sunrise-border hover:bg-sunrise-background hover:text-sunrise-heading"
            >

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-none bg-sunrise-background text-sunrise-accent">
                <Home size={17} strokeWidth={1.7} />
              </span>

              <span className="flex-1">
                View Website
              </span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                className="text-sunrise-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </NavLink>


          </div>
        </div>

        {/* =====================================
            ADMIN PROFILE
        ===================================== */}

        <div className="shrink-0 border-t border-sunrise-border/70 bg-sunrise-surface p-4">

          <div className="mb-4 flex items-center gap-3 rounded-none bg-sunrise-background p-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-sunrise-primary font-display text-xl text-sunrise-heading">
              A
            </div>

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-semibold text-sunrise-heading">
                Administrator
              </p>

              <p className="mt-1 text-[11px] text-sunrise-text">
                Admin Account
              </p>

            </div>

            <ShieldCheck
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-sunrise-accent"
            />

          </div>

          {/* LOGOUT ERROR */}

          {logoutError && (
            <div
              role="alert"
              className="mb-3 flex items-start gap-2 rounded-none border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
            >
              <AlertCircle
                size={15}
                className="mt-0.5 shrink-0"
              />

              <p>{logoutError}</p>
            </div>
          )}

          {/* LOGOUT BUTTON */}

          <button
            type="button"
            disabled={loggingOut}
            onClick={logout}
            className="group flex w-full items-center gap-3 rounded-none border border-sunrise-border px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-sunrise-text transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {loggingOut ? (
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
            ) : (
              <LogOut
                size={17}
                strokeWidth={1.7}
                className="text-sunrise-accent group-hover:text-red-700"
              />
            )}

            {loggingOut
              ? "Logging out..."
              : "Log Out"}

          </button>

          <p className="mt-4 text-center text-[9px] leading-5 text-sunrise-muted">
            © {new Date().getFullYear()} Studio Pointe Apartments
          </p>

        </div>

      </aside>

      {/* =====================================
          MAIN CONTENT AREA
      ===================================== */}

      <div className="min-h-screen min-w-0 lg:pl-[280px]">

        {/* =====================================
            DESKTOP HEADER
        ===================================== */}

        <header className="sticky top-0 z-30 hidden h-20 items-center justify-between gap-5 border-b border-sunrise-border/70 bg-sunrise-background/90 px-8 backdrop-blur-xl lg:flex xl:px-10">

          {/* DYNAMIC BREADCRUMB */}

          <div className="flex min-w-0 items-center gap-3">

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface">
              <Home
                size={16}
                strokeWidth={1.6}
                className="text-sunrise-accent"
              />
            </span>

            <span className="text-xs font-medium text-sunrise-text">
              Studio Pointe Apartments
            </span>

            <ChevronRight
              size={13}
              className="shrink-0 text-sunrise-muted"
            />

            <span className="truncate text-xs font-semibold text-sunrise-heading">
              {currentPage}
            </span>

          </div>

          {/* ADMIN HEADER STATUS */}

          <div className="flex shrink-0 items-center gap-5">

            <div className="flex items-center gap-2 rounded-full border border-sunrise-border bg-sunrise-surface px-3.5 py-2">

              <ShieldCheck
                size={15}
                strokeWidth={1.6}
                className="text-sunrise-accent"
              />

              <span className="text-[10px] font-semibold uppercase tracking-wider text-sunrise-text">
                Admin Workspace
              </span>

            </div>

            <div className="h-7 w-px bg-sunrise-line" />

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sunrise-light font-display text-lg text-sunrise-accent">
              A
            </div>

          </div>

        </header>

        {/* =====================================
            MOBILE BREADCRUMB
        ===================================== */}

        <div className="flex items-center gap-2 border-b border-sunrise-border/50 px-5 py-4 text-xs lg:hidden">

          <Home
            size={14}
            className="text-sunrise-accent"
          />

          <span className="text-sunrise-text">
            Administration
          </span>

          <ChevronRight
            size={12}
            className="text-sunrise-muted"
          />

          <span className="font-medium text-sunrise-heading">
            {currentPage}
          </span>

        </div>

        {/* =====================================
            PAGE CONTENT
        ===================================== */}

        <motion.main
          key={location.pathname}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 12 }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto min-w-0 max-w-[1600px] px-4 py-7 sm:px-7 sm:py-9 lg:px-8 lg:py-10 xl:px-10"
        >

          <Outlet />

        </motion.main>

      </div>
    </div>
  );
}

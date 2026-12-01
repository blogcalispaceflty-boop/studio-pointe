
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

// ================= PUBLIC COMPONENTS =================

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// ================= PUBLIC PAGES =================

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
// import Amenities from "./pages/Amenities.jsx";
import Gallery from "./pages/Gallery.jsx";
import Neighborhood from "./pages/Neighborhood.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetails from "./pages/BlogDetails.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// ================= ADMIN COMPONENTS =================

import AdminLogin from "./admin/login.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import ManageBlogs from "./admin/ManageBlogs.jsx";
import ManageEmails from "./admin/ManageEmails.jsx";
import ManageEmailRecipients from "./admin/ManageEmailRecipients.jsx";
import ChangePassword from "./admin/ChangePassword.jsx";

// Update this import if BlogForm is stored elsewhere.
import BlogForm from "./admin/BlogForm.jsx";

// ================= CONTEXT & API =================

import { AuthProvider } from "./context/AuthContext.jsx";
import { api } from "./services/api";

// =====================================================
// ADMIN AUTHENTICATION PROTECTION
// =====================================================

function RequireAdmin() {
  const [allowed, setAllowed] = useState(null);

  useEffect(() => {
    let active = true;

    const checkAdmin = async () => {
      try {
        const response = await api.get("/api/admin/me");

        // Supports direct JSON and Axios-style responses.
        const payload = response?.data ?? response;

        // Supports { user: {...} } and direct user objects.
        const user = payload?.user ?? payload;

        const isAdmin =
          user?.is_admin === true ||
          user?.is_admin === 1;

        if (active) {
          setAllowed(isAdmin);
        }
      } catch (error) {
        if (active) {
          setAllowed(false);
        }
      }
    };

    checkAdmin();

    return () => {
      active = false;
    };
  }, []);

  // Authentication loading
  if (allowed === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f6f1]">
        <div className="flex flex-col items-center gap-5">
          <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d9e2d5] border-t-[#28372e]" />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#28372e]">
            Checking Admin Access...
          </p>
        </div>
      </div>
    );
  }

  // Unauthenticated or non-admin user
  if (!allowed) {
    return <Navigate to="/admin/login" replace />;
  }

  // Admin access granted
  return <Outlet />;
}

// =====================================================
// PUBLIC WEBSITE LAYOUT
// =====================================================

function PublicLayout() {
  const location = useLocation();

  // Scroll to top when navigating to a new public page.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#f7f6f1]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

// =====================================================
// ADMIN LOGIN GUARD
// =====================================================

function AdminLoginGuard() {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    const checkLogin = async () => {
      try {
        const response = await api.get("/api/admin/me");

        const payload = response?.data ?? response;
        const user = payload?.user ?? payload;

        const isAdmin =
          user?.is_admin === true ||
          user?.is_admin === 1;

        if (active) {
          setStatus(isAdmin ? "authenticated" : "guest");
        }
      } catch {
        if (active) {
          setStatus("guest");
        }
      }
    };

    checkLogin();

    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f6f1]">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d9e2d5] border-t-[#28372e]" />
      </div>
    );
  }

  if (status === "authenticated") {
    return (
      <Navigate
        to="/admin/dashboard"
        replace
      />
    );
  }

  return <AdminLogin />;
}

// =====================================================
// APPLICATION ROUTES
// =====================================================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ============================================
            PUBLIC WEBSITE ROUTES
        ============================================ */}

        <Route element={<PublicLayout />}>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          {/* <Route
            path="/amenities"
            element={<Amenities />}
          /> */}

          <Route
            path="/gallery"
            element={<Gallery />}
          />

          <Route
            path="/neighborhood"
            element={<Neighborhood />}
          />

          <Route
            path="/blog"
            element={<Blog />}
          />

          <Route
            path="/blog/:slug"
            element={<BlogDetails />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

        </Route>

        {/* ============================================
            ADMIN LOGIN
        ============================================ */}

        <Route
          path="/admin/login"
          element={<AdminLoginGuard />}
        />

        {/* ============================================
            PROTECTED ADMIN ROUTES
        ============================================ */}

        <Route element={<RequireAdmin />}>

          {/* Admin panel has its own sidebar and header */}
          <Route element={<AdminLayout />}>

            {/* Admin Root Redirect */}
            <Route
              path="/admin"
              element={
                <Navigate
                  to="/admin/dashboard"
                  replace
                />
              }
            />

            {/* Admin Dashboard */}
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />

            {/* Manage Blogs */}
            <Route
              path="/admin/blogs"
              element={<ManageBlogs />}
            />

            {/* Create New Blog */}
            <Route
              path="/admin/blogs/new"
              element={<BlogForm />}
            />

            {/* Edit Existing Blog */}
            <Route
              path="/admin/blogs/:id/edit"
              element={<BlogForm />}
            />

            {/* Email History */}
            <Route
              path="/admin/emails"
              element={<ManageEmails />}
            />

            {/* Email Recipients */}
            <Route
              path="/admin/email-recipients"
              element={<ManageEmailRecipients />}
            />

            {/* Change Password */}
            <Route
              path="/admin/change-password"
              element={<ChangePassword />}
            />

          </Route>
        </Route>

        {/* ============================================
            FALLBACK ROUTE
        ============================================ */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

// =====================================================
// REACT 19 ROOT
// =====================================================

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

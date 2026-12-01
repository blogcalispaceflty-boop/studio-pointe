import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  Heart,
  MessageCircle,
  ImageIcon,
  RefreshCw,
  CalendarDays,
  ArrowUpRight,
  FileText,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  FileClock,
  CalendarClock,
} from "lucide-react";
import { api } from "../services/api";
import { getBlogImage } from "../utils/blogImage";
// ============================================
// HELPERS
// ============================================
const getStatus = (blog) => {
  if (blog.status === "scheduled") {
    return "scheduled";
  }
  // Support older records stored as draft + scheduled_at.
  if (
    blog.status === "draft" &&
    blog.scheduled_at &&
    new Date(blog.scheduled_at).getTime() > Date.now()
  ) {
    return "scheduled";
  }
  return blog.status || "draft";
};
const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
const formatNumber = (value) => {
  if (value === null || value === undefined) {
    return "—";
  }
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return "—";
  }
  return new Intl.NumberFormat("en-US", {
    notation: number >= 10000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(number);
};
// ============================================
// FEATURED IMAGE
// ============================================
function BlogThumbnail({ blog }) {
  const [failed, setFailed] = useState(false);
  const image = getBlogImage(blog);
  useEffect(() => {
    setFailed(false);
  }, [image]);
  return (
    <div className="relative h-[76px] w-[112px] shrink-0 overflow-hidden rounded-none border border-sunrise-border bg-sunrise-light">
      {image && !failed ? (
        <img
          src={image}
          alt={blog.title || "Blog featured image"}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 text-sunrise-text">
          <ImageIcon size={24} strokeWidth={1.5} />
          <span className="text-[10px]">
            No Image
          </span>
        </div>
      )}
    </div>
  );
}
// ============================================
// SUMMARY CARD
// ============================================
function SummaryCard({
  title,
  value,
  icon: Icon,
  iconColor,
  iconBg,
  loading,
  active = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative w-full overflow-hidden rounded-none border bg-sunrise-surface p-6 text-left transition-all duration-300 hover:border-sunrise-gold hover:shadow-sm ${
        active
          ? "border-sunrise-accent shadow-sm"
          : "border-sunrise-border"
      }`}
    >
      <div className="mb-7 flex items-start justify-between gap-4">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-none"
          style={{ backgroundColor: iconBg }}
        >
          <Icon
            size={23}
            strokeWidth={1.8}
            style={{ color: iconColor }}
          />
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-sunrise-text">
          Overview
        </span>
      </div>
      <p className="text-xs font-medium text-sunrise-text">
        {title}
      </p>
      <h3 className="mt-3 font-display text-[42px] leading-none tracking-tight text-sunrise-heading">
        {loading ? "—" : formatNumber(value)}
      </h3>
      <span
        className={`absolute bottom-0 left-0 h-[3px] transition-all duration-500 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
        style={{ backgroundColor: iconColor }}
      />
    </button>
  );
}
// ============================================
// STATUS BADGE
// ============================================
function StatusBadge({ status }) {
  const styles = {
    published: "bg-[#e7f2e8] text-[#2f7043]",
    draft: "bg-[#f4eee2] text-[#956f37]",
    scheduled: "bg-[#e7eef9] text-[#426c9c]",
  };
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-none px-3.5 py-2 text-[11px] font-semibold capitalize ${
        styles[status] || styles.draft
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
// ============================================
// ENGAGEMENT CELL
// ============================================
function StatCell({ icon: Icon, value, label }) {
  return (
    <div
      title={`${label}: ${value ?? "Unavailable"}`}
      className="inline-flex items-center gap-2.5"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-none bg-sunrise-light">
        <Icon
          size={17}
          strokeWidth={1.8}
          className="text-sunrise-heading"
        />
      </span>
      <span className="text-sm font-semibold tabular-nums text-sunrise-heading">
        {formatNumber(value)}
      </span>
    </div>
  );
}
// ============================================
// MAIN COMPONENT
// ============================================
export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [publishedCount, setPublishedCount] = useState(0);
  const [draftCount, setDraftCount] = useState(0);
  const [scheduledCount, setScheduledCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  // ============================================
  // LOAD BLOGS
  // ============================================
  const loadBlogs = useCallback(async (requestedPage) => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(
        `/admin/blogs?page=${requestedPage}`
      );
      // Support Axios-style and direct JSON responses.
      const payload = response?.data ?? response;
      const records = Array.isArray(payload)
        ? payload
        : payload?.data || [];
      setBlogs(records);
      setTotal(
        Number(payload?.total ?? records.length)
      );
      setLastPage(
        Math.max(1, Number(payload?.last_page ?? 1))
      );
      setPublishedCount(
        Number(payload?.published_count ?? 0)
      );
      setDraftCount(
        Number(payload?.draft_count ?? 0)
      );
      setScheduledCount(
        Number(payload?.scheduled_count ?? 0)
      );
      return records;
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to load blog articles."
      );
      return null;
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    loadBlogs(page);
  }, [page, loadBlogs]);
  // ============================================
  // REFRESH
  // ============================================
  const refresh = () => {
    loadBlogs(page);
  };
  // ============================================
  // SEARCH + STATUS FILTER
  // ============================================
  const filteredBlogs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return blogs.filter((blog) => {
      const matchesSearch =
        (blog.title || "")
          .toLowerCase()
          .includes(query) ||
        (blog.category || "")
          .toLowerCase()
          .includes(query) ||
        (blog.excerpt || "")
          .toLowerCase()
          .includes(query);
      const matchesFilter =
        filter === "all" ||
        getStatus(blog) === filter;
      return matchesSearch && matchesFilter;
    });
  }, [blogs, search, filter]);
  // ============================================
  // DELETE BLOG
  // ============================================
  const deleteBlog = async (blog) => {
    if (deletingId !== null) return;
    const confirmed = window.confirm(
      `Are you sure you want to delete "${blog.title}"?`
    );
    if (!confirmed) return;
    setDeletingId(blog.id);
    setError("");
    try {
      await api.delete(`/admin/blogs/${blog.id}`);
      if (blogs.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      } else {
        await loadBlogs(page);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to delete this blog."
      );
    } finally {
      setDeletingId(null);
    }
  };
  // ============================================
  // SUMMARY DATA
  // ============================================
  const summary = [
    {
      title: "Total Blogs",
      value: total,
      icon: FileText,
      iconColor: "var(--color-sunrise-heading)",
      iconBg: "var(--color-sunrise-light)",
      filterValue: "all",
    },
    {
      title: "Published Blogs",
      value: publishedCount,
      icon: CheckCircle2,
      iconColor: "#287348",
      iconBg: "#e6f3ea",
      filterValue: "published",
    },
    {
      title: "Draft Blogs",
      value: draftCount,
      icon: FileClock,
      iconColor: "#9b722e",
      iconBg: "#f8f0e2",
      filterValue: "draft",
    },
    {
      title: "Scheduled Blogs",
      value: scheduledCount,
      icon: CalendarClock,
      iconColor: "#426b9a",
      iconBg: "#e8eef8",
      filterValue: "scheduled",
    },
  ];
  // ============================================
  // RENDER
  // ============================================
  return (
    <div className="pb-16 text-sunrise-heading">
      {/* ================= HEADER ================= */}
      <div className="relative isolate mb-9 flex flex-wrap items-end justify-between gap-6 overflow-hidden rounded-none border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg aria-hidden="true" viewBox="0 0 320 320" fill="none" className="pointer-events-none absolute -right-16 -top-32 -z-10 h-80 w-80 text-sunrise-heading/15">
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={12 + i * 13} y={12 + i * 13} width={276 - i * 26} height={276 - i * 26} stroke="currentColor" strokeWidth="0.8" />
          ))}
        </svg>
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-9 bg-sunrise-accent" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-sunrise-gold">
              Studio Pointe Apartments / Content Management
            </p>
          </div>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.6rem)] leading-[1.08] tracking-tight">
            Manage{" "}
            <span className="italic font-normal text-sunrise-gold">
              Blogs.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-sunrise-text">
            Manage your Studio Pointe Journal articles, publishing
            schedules, and track reader engagement.
          </p>
        </div>
        <Link
          to="/admin/blogs/new"
          className="group inline-flex items-center gap-3 rounded-none bg-sunrise-button px-6 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition hover:bg-sunrise-hover"
        >
          <Plus size={18} />
          Create New Blog
          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
      {/* ================= SUMMARY CARDS ================= */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => (
          <SummaryCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            iconColor={item.iconColor}
            iconBg={item.iconBg}
            loading={loading}
            active={filter === item.filterValue}
            onClick={() => setFilter(item.filterValue)}
          />
        ))}
      </div>
      {/* ================= TABLE CONTAINER ================= */}
      <section className="overflow-hidden rounded-none border border-sunrise-border bg-sunrise-surface shadow-sm">
        {/* SEARCH + FILTER */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sunrise-border px-5 py-6 sm:px-7">
          <div className="flex min-w-0 basis-full flex-1 sm:basis-auto sm:min-w-[220px] items-center gap-3 rounded-none border border-sunrise-border bg-sunrise-background px-4 focus-within:border-sunrise-heading">
            <Search
              size={19}
              className="shrink-0 text-sunrise-heading"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, category, or excerpt..."
              className="h-12 w-full min-w-0 bg-transparent text-sm text-sunrise-heading outline-none placeholder:text-sunrise-text"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="h-12 rounded-none border border-sunrise-border bg-sunrise-background px-4 text-xs font-medium text-sunrise-heading outline-none focus:border-sunrise-heading"
            >
              <option value="all">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="scheduled">Scheduled</option>
            </select>
            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              title="Refresh Blogs"
              aria-label="Refresh blogs"
              className="flex h-12 w-12 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-background transition hover:bg-sunrise-light disabled:opacity-50"
            >
              <RefreshCw
                size={18}
                className={`text-sunrise-heading ${
                  loading ? "animate-spin" : ""
                }`}
              />
            </button>
          </div>
        </div>
        {/* ERROR MESSAGE */}
        {error && (
          <div
            role="alert"
            className="m-6 flex items-start gap-3 rounded-none border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={19} className="shrink-0" />
            {error}
          </div>
        )}
        {/* ================= BLOG TABLE ================= */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1250px] border-collapse text-left">
            {/* TABLE HEAD */}
            <thead className="bg-sunrise-background">
              <tr className="border-b border-sunrise-border">
                {[
                  "Article",
                  "Category",
                  "Status",
                  "Views",
                  "Likes",
                  "Comments",
                  "Created Date",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className={`whitespace-nowrap px-5 py-5 text-[10px] font-bold uppercase tracking-[0.15em] text-sunrise-text ${
                      heading === "Actions"
                        ? "text-right"
                        : ""
                    }`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            {/* TABLE BODY */}
            <tbody className="divide-y divide-sunrise-light">
              {!loading &&
                filteredBlogs.map((blog) => {
                  const status = getStatus(blog);
                  return (
                    <tr
                      key={blog.id}
                      className="group transition-colors duration-200 hover:bg-sunrise-background"
                    >
                      {/* ARTICLE + IMAGE */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-4">
                          <BlogThumbnail blog={blog} />
                          <div className="min-w-0">
                            <Link
                              to={`/admin/blogs/${blog.id}/edit`}
                              className="block max-w-[220px] truncate text-sm font-semibold leading-6 text-sunrise-heading hover:text-sunrise-gold"
                              title={blog.title}
                            >
                              {blog.title}
                            </Link>
                            {blog.excerpt && (
                              <p className="mt-1.5 max-w-[220px] truncate text-xs text-sunrise-text">
                                {blog.excerpt}
                              </p>
                            )}
                            <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.13em] text-sunrise-text">
                              Article #{blog.id}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* CATEGORY */}
                      <td className="px-5 py-5">
                        <span className="inline-flex rounded-none bg-sunrise-light px-3 py-2 text-xs font-medium text-sunrise-text">
                          {blog.category || "General"}
                        </span>
                      </td>
                      {/* STATUS */}
                      <td className="px-5 py-5">
                        <StatusBadge status={status} />
                      </td>
                      {/* VIEWS */}
                      <td className="px-5 py-5">
                        <StatCell
                          icon={Eye}
                          value={blog.views_count ?? blog.views}
                          label="Views"
                        />
                      </td>
                      {/* LIKES */}
                      <td className="px-5 py-5">
                        <StatCell
                          icon={Heart}
                          value={blog.likes_count}
                          label="Likes"
                        />
                      </td>
                      {/* COMMENTS */}
                      <td className="px-5 py-5">
                        <StatCell
                          icon={MessageCircle}
                          value={blog.comments_count}
                          label="Comments"
                        />
                      </td>
                      {/* CREATED DATE */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2 whitespace-nowrap text-xs text-sunrise-text">
                          <CalendarDays
                            size={16}
                            className="shrink-0 text-sunrise-heading"
                          />
                          {formatDate(blog.created_at)}
                        </div>
                        {status === "scheduled" && (
                          <p className="mt-2 whitespace-nowrap text-[10px] text-sunrise-text">
                            Due: {formatDate(blog.scheduled_at)}
                          </p>
                        )}
                      </td>
                      {/* ACTIONS */}
                      <td className="px-5 py-5">
                        <div className="flex items-center justify-end gap-2">
                          {/* VIEW PUBLISHED BLOG */}
                          {status === "published" && blog.slug && (
                            <Link
                              to={`/blog/${blog.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="View Blog"
                              aria-label={`View ${blog.title}`}
                              className="flex h-9 w-9 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface text-sunrise-heading transition hover:bg-sunrise-light"
                            >
                              <Eye size={17} />
                            </Link>
                          )}
                          {/* EDIT BLOG */}
                          <Link
                            to={`/admin/blogs/${blog.id}/edit`}
                            title="Edit Blog"
                            aria-label={`Edit ${blog.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface text-sunrise-heading transition hover:bg-sunrise-light"
                          >
                            <Pencil size={17} />
                          </Link>
                          {/* DELETE BLOG */}
                          <button
                            type="button"
                            onClick={() => deleteBlog(blog)}
                            disabled={deletingId !== null}
                            title="Delete Blog"
                            aria-label={`Delete ${blog.title}`}
                            className="flex h-9 w-9 items-center justify-center rounded-none border border-red-100 bg-sunrise-surface text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {deletingId === blog.id ? (
                              <RefreshCw
                                size={17}
                                className="animate-spin"
                              />
                            ) : (
                              <Trash2 size={17} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {/* LOADING */}
          {loading && (
            <div className="flex items-center justify-center gap-3 py-14">
              <RefreshCw
                size={20}
                className="animate-spin text-sunrise-heading"
              />
              <span className="text-sm text-sunrise-text">
                Loading blog articles...
              </span>
            </div>
          )}
          {/* EMPTY STATE */}
          {!loading && filteredBlogs.length === 0 && (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-none bg-sunrise-light">
                <FileText
                  size={29}
                  strokeWidth={1.5}
                  className="text-sunrise-heading"
                />
              </div>
              <h3 className="font-display text-2xl">
                No Blogs Found
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-sunrise-text">
                Try adjusting your search or status
                filter, or create a new article.
              </p>
              <Link
                to="/admin/blogs/new"
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sunrise-heading"
              >
                <Plus size={17} />
                Create New Blog
              </Link>
            </div>
          )}
        </div>
        {/* ================= PAGINATION ================= */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sunrise-border bg-sunrise-background px-7 py-5">
          <p className="text-xs text-sunrise-text">
            Page{" "}
            <span className="font-semibold text-sunrise-heading">
              {page}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-sunrise-heading">
              {lastPage}
            </span>
            {" "}· {total} total articles
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((prev) => prev - 1)}
              className="flex h-10 items-center gap-2 rounded-none border border-sunrise-border px-4 text-xs font-semibold text-sunrise-heading transition hover:bg-sunrise-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
              Previous
            </button>
            <button
              type="button"
              disabled={page >= lastPage || loading}
              onClick={() => setPage((prev) => prev + 1)}
              className="flex h-10 items-center gap-2 rounded-none border border-sunrise-border px-4 text-xs font-semibold text-sunrise-heading transition hover:bg-sunrise-light disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>
      {/* TABLE FOOTNOTE */}
      <p className="mt-5 text-xs leading-6 text-sunrise-text">
        Blog totals are loaded from Laravel across all
        records. Search and status filters currently
        apply to the loaded page. Engagement statistics
        depend on the data available from the backend.
      </p>
    </div>
  );
}

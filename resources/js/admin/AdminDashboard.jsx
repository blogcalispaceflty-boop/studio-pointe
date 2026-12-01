import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Mail,
  ArrowUpRight,
  Plus,
  RefreshCw,
  Eye,
  Heart,
  MessageSquare,
  Users,
  TrendingUp,
  BarChart2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { api } from "../services/api";

const dateText = (value) =>
  value ? new Date(value).toLocaleDateString() : "—";

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState([]);
  const [emails, setEmails] = useState([]);
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");

    try {
      const [blogRes, emailRes, statsRes] = await Promise.allSettled([
        api.get("/api/admin/blogs"),
        api.get("/api/admin/email-history"),
        api.get("/api/admin/dashboard-stats"),
      ]);

      let hasSuccess = false;

      if (blogRes.status === "fulfilled") {
        hasSuccess = true;
        const blogPayload = blogRes.value?.data ?? blogRes.value;
        const blogList = Array.isArray(blogPayload)
          ? blogPayload
          : blogPayload.data || [];
        setBlogs(blogList);
      }

      if (emailRes.status === "fulfilled") {
        hasSuccess = true;
        const emailPayload = emailRes.value?.data ?? emailRes.value;
        const emailList = Array.isArray(emailPayload)
          ? emailPayload
          : emailPayload.data || [];
        setEmails(emailList);
      }

      if (statsRes.status === "fulfilled") {
        hasSuccess = true;
        const sData = statsRes.value?.data ?? statsRes.value;
        setStatsData(sData);
      }

      if (!hasSuccess) {
        setError("Unable to load dashboard information.");
      } else if ([blogRes, emailRes, statsRes].some(result => result.status === "rejected")) {
        setError("Some dashboard information could not be loaded. Refresh to try again.");
      }
    } catch {
      setError("Unable to load dashboard information.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const totals = statsData?.totals || {};
  const engagementTrend = statsData?.engagement_trend || [];
  const categoryData = statsData?.category_distribution || [];

  const mainStats = [
    {
      title: "Total Articles",
      value: totals.blogs ?? blogs.length,
      icon: FileText,
      text: `${totals.published ?? "—"} published · ${totals.scheduled ?? "—"} scheduled · ${totals.drafts ?? totals.draft ?? "—"} drafts`,
    },
    {
      title: "Total Article Views",
      value: totals.views ?? "—",
      icon: Eye,
      text: "Across all published posts",
    },
    {
      title: "Article Likes",
      value: totals.likes ?? "—",
      icon: Heart,
      text: "Community reader favorites",
    },
    {
      title: "Article Comments",
      value: totals.comments ?? "—",
      icon: MessageSquare,
      text: "Approved resident discussions",
    },
    {
      title: "Registered Residents",
      value: totals.users ?? "—",
      icon: Users,
      text: "Public community members",
    },
    {
      title: "Inquiries Received",
      value: totals.emails ?? emails.length,
      icon: Mail,
      text: `${totals.unread_emails ?? "—"} unread messages`,
    },
  ];

  return (
    <div className="space-y-8 text-sunrise-heading">
      {/* studiopointe ADMIN HEADER */}
      <div className="relative isolate flex flex-wrap items-end justify-between gap-6 overflow-hidden rounded-none border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute -right-24 -top-36 -z-10 h-96 w-96 text-sunrise-accent/25">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${20 + i * 30} 20V380 M20 ${20 + i * 30}H380`} stroke="currentColor" strokeWidth="0.8" />
          ))}
        </svg>
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">
            Studio Pointe Apartments / Administration
          </p>
          <h1 className="font-display text-4xl tracking-tight sm:text-5xl text-sunrise-heading">
            Dashboard &amp; <span className="italic text-sunrise-accent">Analytics.</span>
          </h1>
          <p className="mt-2 text-sm text-sunrise-text">
            Monitor Studio Pointe Journal readership, community engagement, and leasing inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="flex items-center gap-2 border border-sunrise-border bg-sunrise-surface px-5 py-3 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:bg-sunrise-background transition rounded-none"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <Link
            to="/admin/blogs/new"
            className="flex items-center gap-2 bg-sunrise-button px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-sunrise-hover transition rounded-none"
          >
            <Plus size={16} />
            New Blog
          </Link>
        </div>
      </div>

      {error && (
        <p role="alert" className="bg-red-50 p-4 text-sm text-red-700 border border-red-200 rounded-none">
          {error}
        </p>
      )}

      {/* METRIC CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mainStats.map(({ title, value, icon: Icon, text }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-none border border-sunrise-border bg-sunrise-surface p-6 shadow-none transition duration-300 hover:-translate-y-1 hover:shadow-none"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-sunrise-accent" />
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-sunrise-text">
                {title}
              </p>
              <span className="flex h-10 w-10 items-center justify-center rounded-none bg-sunrise-light">
                <Icon size={18} className="text-sunrise-accent" />
              </span>
            </div>

            <p className="font-display text-4xl font-semibold text-sunrise-heading">
              {loading ? "—" : value}
            </p>
            <p className="mt-2 text-xs text-sunrise-text">
              {text}
            </p>
          </div>
        ))}
      </div>

      {/* CHARTS SECTION */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Engagement Trend Chart (7 Days) */}
        <div className="lg:col-span-2 border border-sunrise-border bg-sunrise-surface p-6 sm:p-8 rounded-none shadow-none">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-none bg-sunrise-button/10 text-sunrise-heading">
                <TrendingUp size={18} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-sunrise-heading">
                  7-Day Reader Engagement
                </h3>
                <p className="text-xs text-sunrise-text">
                  Views, Likes, and Comments over the past 7 days
                </p>
              </div>
            </div>
          </div>

          <div className="h-[280px] w-full pt-4">
            {engagementTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={engagementTrend}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-sunrise-heading)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--color-sunrise-heading)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="likesGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-sunrise-primary)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--color-sunrise-primary)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="commentsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-sunrise-gold, #8C7438)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--color-sunrise-gold, #8C7438)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sunrise-light)" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "var(--color-sunrise-text)" }}
                    axisLine={{ stroke: "var(--color-sunrise-border)" }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: "var(--color-sunrise-text)" }}
                    axisLine={{ stroke: "var(--color-sunrise-border)" }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--color-sunrise-surface)",
                      border: "1px solid var(--color-sunrise-border)",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ paddingTop: "12px", fontSize: "12px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    name="Views"
                    stroke="var(--color-sunrise-heading)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#viewsGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="likes"
                    name="Likes"
                    stroke="var(--color-sunrise-gold, #8C7438)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#likesGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="comments"
                    name="Comments"
                    stroke="var(--color-sunrise-gold, #8C7438)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#commentsGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-sunrise-text">
                No engagement history yet recorded.
              </div>
            )}
          </div>
        </div>

        {/* Category Breakdown Bar Chart */}
        <div className="border border-sunrise-border bg-sunrise-surface p-6 sm:p-8 rounded-none shadow-none flex flex-col justify-between">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-none bg-sunrise-accent/15 text-sunrise-accent">
                <BarChart2 size={18} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold text-sunrise-heading">
                  Categories
                </h3>
                <p className="text-xs text-sunrise-text">
                  Articles published per category
                </p>
              </div>
            </div>

            <div className="h-[240px] w-full pt-2">
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={categoryData}
                    margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-sunrise-light)" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 10, fill: "var(--color-sunrise-text)" }}
                      axisLine={{ stroke: "var(--color-sunrise-border)" }}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11, fill: "var(--color-sunrise-text)" }}
                      axisLine={{ stroke: "var(--color-sunrise-border)" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-sunrise-surface)",
                        border: "1px solid var(--color-sunrise-border)",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="count"
                      name="Articles"
                      fill="var(--color-sunrise-accent)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-sunrise-text">
                  No category data available.
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-sunrise-light flex items-center justify-between text-xs text-sunrise-text">
            <span>Total Categories</span>
            <span className="font-semibold text-sunrise-heading">{categoryData.length}</span>
          </div>
        </div>
      </div>

      {/* RECENT LISTS */}
      <div className="grid gap-6 xl:grid-cols-2">
        {/* RECENT BLOGS */}
        <section className="border border-sunrise-border bg-sunrise-surface p-6 sm:p-8 rounded-none shadow-none">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-sunrise-accent">
                Content
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-sunrise-heading">
                Recent Articles
              </h2>
            </div>
            <Link
              to="/admin/blogs"
              aria-label="Manage blogs"
              className="p-2 hover:bg-sunrise-background rounded-none transition"
            >
              <ArrowUpRight size={20} className="text-sunrise-heading" />
            </Link>
          </div>

          {blogs.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-sunrise-text">No blogs found.</p>
              <Link
                to="/admin/blogs/new"
                className="mt-3 inline-block text-xs font-semibold text-sunrise-heading underline uppercase tracking-wider"
              >
                Create your first blog
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-sunrise-light">
              {blogs.slice(0, 5).map((blog) => (
                <div
                  key={blog.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-sunrise-heading">
                      {blog.title}
                    </p>
                    <p className="mt-1 text-xs text-sunrise-text">
                      {dateText(blog.created_at)} · {blog.category || "Uncategorized"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-none ${
                        blog.status === "published"
                          ? "bg-green-50 text-green-800"
                          : blog.status === "scheduled"
                          ? "bg-blue-50 text-blue-800"
                          : "bg-sunrise-light text-sunrise-accent"
                      }`}
                    >
                      {blog.status}
                    </span>
                    <Link
                      to={`/admin/blogs/${blog.id}/edit`}
                      className="text-xs font-medium text-sunrise-heading underline hover:text-sunrise-accent"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* RECENT EMAILS */}
        <section className="border border-sunrise-border bg-sunrise-surface p-6 sm:p-8 rounded-none shadow-none">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-sunrise-accent">
                Communication
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-sunrise-heading">
                Recent Inquiries
              </h2>
            </div>
            <Link
              to="/admin/emails"
              aria-label="View email history"
              className="p-2 hover:bg-sunrise-background rounded-none transition"
            >
              <ArrowUpRight size={20} className="text-sunrise-heading" />
            </Link>
          </div>

          {emails.length === 0 ? (
            <p className="py-8 text-center text-sm text-sunrise-text">
              No inquiries found.
            </p>
          ) : (
            <div className="divide-y divide-sunrise-light">
              {emails.slice(0, 5).map((email) => (
                <div
                  key={email.id}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-sunrise-heading">
                      {email.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-sunrise-text">
                      {email.subject || email.message}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-sunrise-text">
                    {dateText(email.created_at)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

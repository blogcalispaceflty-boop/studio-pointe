import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Calendar,
  Clock,
  Search,
  LoaderCircle,
  FileText,
  Sparkles,
  Eye,
  Heart,
  MessageSquare,
} from "lucide-react";
import { api } from "../services/api";
import { getBlogImage } from "../utils/blogImage";

const formatDate = (dateString) => {
  if (!dateString) return "";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const getReadingTime = (content) => {
  if (!content) return "1 min read";
  const plain = content.replace(/<[^>]*>/g, " ").trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
};

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchBlogs = async (pageNumber = 1) => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get(`/api/blogs?page=${pageNumber}`);
      const payload = res.data ?? res;
      const dataList = Array.isArray(payload)
        ? payload
        : payload.data || [];

      setBlogs(dataList);
      setLastPage(payload.last_page || 1);
      setPage(payload.current_page || pageNumber);
    } catch (err) {
      setError("Unable to load journal articles. Please check back shortly.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(page);
  }, [page]);

  // Extract unique categories from current blogs
  const categories = useMemo(() => {
    const set = new Set();
    blogs.forEach((b) => {
      if (b.category && b.category.trim()) {
        set.add(b.category.trim());
      }
    });
    return ["all", ...Array.from(set)];
  }, [blogs]);

  // Client filtering on search and category
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchCat =
        selectedCategory === "all" ||
        (blog.category &&
          blog.category.trim().toLowerCase() === selectedCategory.toLowerCase());

      const matchSearch =
        !searchQuery.trim() ||
        (blog.title &&
          blog.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (blog.excerpt &&
          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCat && matchSearch;
    });
  }, [blogs, selectedCategory, searchQuery]);

  const featuredBlog = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const remainingBlogs =
    filteredBlogs.length > 1 ? filteredBlogs.slice(1) : [];

  return (
    <main className="bg-sunrise-background text-sunrise-heading min-h-screen">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-sunrise-background px-6 pb-20 pt-32 lg:px-10 lg:pb-24 lg:pt-40 border-b border-sunrise-border">
        <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute -right-24 -top-20 -z-10 h-[500px] w-[500px] text-sunrise-accent/20">
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={8 + i * 12} y={8 + i * 12} width={384 - i * 24} height={384 - i * 24} stroke="currentColor" strokeWidth="0.8" />)}
        </svg>
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">Studio Pointe Apartments / Stories & Insights</p>

          <h1 className="font-display text-[clamp(3rem,8vw,8rem)] tracking-[-0.05em] text-sunrise-heading leading-[0.98]">
            The Studio Pointe <span className="italic font-normal text-sunrise-accent">Journal.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base sm:text-lg leading-8 text-sunrise-heading/85">
            Discover apartment living inspiration, local guides to Hollywood,
            everyday home tips, and community updates from Studio Pointe Apartments.
          </p>
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="border-b border-sunrise-border bg-sunrise-surface/70 backdrop-blur-sm relative z-20">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-none px-4 py-2.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${selectedCategory === cat
                    ? "bg-sunrise-button text-sunrise-surface"
                    : "bg-sunrise-light text-sunrise-heading/70 hover:text-sunrise-heading hover:bg-sunrise-primary/40"
                  }`}
              >
                {cat === "all" ? "All Articles" : cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sunrise-heading/50"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search articles on this page"
              placeholder="Search this page..."
              className="w-full rounded-none bg-sunrise-light pl-9 pr-4 py-2 text-xs text-sunrise-heading placeholder:text-sunrise-heading/40 outline-none border border-transparent focus:border-sunrise-heading transition-colors"
            />
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        {loading ? (
          <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4">
            <LoaderCircle size={36} className="animate-spin text-sunrise-heading" />
            <p className="text-xs uppercase tracking-widest text-sunrise-text">
              Loading Journal Articles...
            </p>
          </div>
        ) : error ? (
          <div className="mx-auto max-w-xl text-center py-16 border border-sunrise-border bg-sunrise-surface p-10">
            <p className="text-sm text-red-700 mb-4">{error}</p>
            <button
              onClick={() => fetchBlogs(page)}
              className="inline-flex items-center justify-center gap-3 rounded-none bg-sunrise-button px-6 py-3.5 font-medium text-sunrise-surface transition-colors hover:bg-sunrise-hover text-xs"
            >
              Try Again
            </button>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="mx-auto max-w-2xl text-center py-20 border border-sunrise-border bg-sunrise-surface p-12">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center bg-sunrise-light rounded-none text-sunrise-heading">
              <FileText size={28} />
            </div>
            <h3 className="font-display text-3xl mb-3 text-sunrise-heading">
              No Stories Found
            </h3>
            <p className="text-sm leading-7 text-sunrise-heading/70 max-w-md mx-auto">
              {searchQuery || selectedCategory !== "all"
                ? "No articles on this page match your current search or category filter. Try clearing filters to see all articles."
                : "We are currently curating stories for the Studio Pointe Journal. Check back soon for living guides and updates."}
            </p>
            {(searchQuery || selectedCategory !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="inline-flex items-center justify-center rounded-none border border-sunrise-border px-5 py-3 font-medium text-sunrise-heading transition-colors hover:border-sunrise-accent hover:text-sunrise-accent disabled:cursor-not-allowed mt-6 text-xs"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-16">
            {/* FEATURED STORY (FIRST ARTICLE) */}
            {featuredBlog && (
              <article className="rounded-none border border-sunrise-border bg-sunrise-surface overflow-hidden group hover:border-sunrise-accent transition-colors duration-300">
                <div className="grid lg:grid-cols-12 gap-0">
                  {/* Image */}
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-sunrise-light min-h-[300px]">
                    {getBlogImage(featuredBlog) ? (
                      <img
                        src={getBlogImage(featuredBlog)}
                        alt={featuredBlog.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-sunrise-light p-8 text-center text-sunrise-heading/40">
                        <Sparkles size={36} className="mb-2" />
                        <span className="text-xs uppercase tracking-widest font-semibold">
                          Studio Pointe Journal Feature
                        </span>
                      </div>
                    )}
                    {featuredBlog.category && (
                      <span className="absolute top-5 left-5 rounded-none bg-sunrise-button text-sunrise-surface text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5">
                        {featuredBlog.category}
                      </span>
                    )}
                  </div>

                  {/* Text Content */}
                  <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-sunrise-text mb-4">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          {formatDate(
                            featuredBlog.published_at || featuredBlog.created_at
                          )}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={14} />
                          {getReadingTime(featuredBlog.content)}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1 text-sunrise-accent/80">
                          <Eye size={13} /> {featuredBlog.views_count ?? 0}
                        </span>
                        <span className="flex items-center gap-1 text-sunrise-accent/80">
                          <Heart size={13} /> {featuredBlog.likes_count ?? 0}
                        </span>
                        <span className="flex items-center gap-1 text-sunrise-accent/80">
                          <MessageSquare size={13} /> {featuredBlog.comments_count ?? 0}
                        </span>
                      </div>

                      <h2 className="font-display text-3xl sm:text-4xl text-sunrise-heading leading-tight mb-5 group-hover:text-sunrise-accent transition-colors">
                        <Link to={`/blog/${featuredBlog.slug}`}>
                          {featuredBlog.title}
                        </Link>
                      </h2>

                      {featuredBlog.excerpt && (
                        <p className="text-sm sm:text-base leading-7 text-sunrise-heading/80 mb-8 line-clamp-4">
                          {featuredBlog.excerpt}
                        </p>
                      )}
                    </div>

                    <Link
                      to={`/blog/${featuredBlog.slug}`}
                      className="inline-flex items-center gap-3 border-b border-sunrise-accent pb-2 text-sm font-medium text-sunrise-accent group/link w-fit"
                    >
                      Read Full Story
                      <ArrowRight
                        size={15}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* REMAINING ARTICLES GRID */}
            {remainingBlogs.length > 0 && (
              <div>
                <div className="mb-8 border-b border-sunrise-border pb-4">
                  <h3 className="font-display text-2xl sm:text-3xl text-sunrise-heading">
                    More from the Journal
                  </h3>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingBlogs.map((blog) => (
                    <article
                      key={blog.id}
                      className="rounded-none border border-sunrise-border bg-sunrise-surface overflow-hidden group hover:border-sunrise-accent hover:shadow-sm transition-all duration-300 flex flex-col"
                    >
                      {/* Image */}
                      <Link
                        to={`/blog/${blog.slug}`}
                        className="aspect-[16/10] overflow-hidden bg-sunrise-light relative block"
                      >
                        {getBlogImage(blog) ? (
                          <img
                            src={getBlogImage(blog)}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-sunrise-light text-sunrise-heading/30">
                            <FileText size={32} />
                          </div>
                        )}
                        {blog.category && (
                          <span className="absolute top-4 left-4 rounded-none bg-sunrise-button/90 text-sunrise-surface text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1">
                            {blog.category}
                          </span>
                        )}
                      </Link>

                      {/* Content */}
                      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-sunrise-text mb-3">
                            <span>
                              {formatDate(
                                blog.published_at || blog.created_at
                              )}
                            </span>
                            <span>·</span>
                            <span>{getReadingTime(blog.content)}</span>
                            <span>·</span>
                            <span className="flex items-center gap-0.5 text-sunrise-accent/80">
                              <Eye size={12} /> {blog.views_count ?? 0}
                            </span>
                            <span className="flex items-center gap-0.5 text-sunrise-accent/80">
                              <Heart size={12} /> {blog.likes_count ?? 0}
                            </span>
                            <span className="flex items-center gap-0.5 text-sunrise-accent/80">
                              <MessageSquare size={12} /> {blog.comments_count ?? 0}
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl text-sunrise-heading mb-3 group-hover:text-sunrise-accent transition-colors line-clamp-2">
                            <Link to={`/blog/${blog.slug}`}>{blog.title}</Link>
                          </h3>

                          {blog.excerpt && (
                            <p className="text-xs sm:text-sm leading-6 text-sunrise-heading/75 line-clamp-3 mb-6">
                              {blog.excerpt}
                            </p>
                          )}
                        </div>

                        <Link
                          to={`/blog/${blog.slug}`}
                          className="inline-flex items-center gap-3 border-b border-sunrise-accent pb-2 text-sm font-medium text-sunrise-accent text-[11px] group/link w-fit pt-2"
                        >
                          Read Story
                          <ArrowRight
                            size={13}
                            className="group-hover/link:translate-x-1 transition-transform"
                          />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}


          </div>
        )}
        {/* PAGINATION */}
        {!loading && !error && lastPage > 1 && (
          <div className="flex items-center justify-center gap-4 pt-10 border-t border-sunrise-border">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => {
                setSelectedCategory("all");
                setPage((p) => p - 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center rounded-none border border-sunrise-border px-5 py-3 font-medium text-sunrise-heading transition-colors hover:border-sunrise-accent hover:text-sunrise-accent disabled:cursor-not-allowed text-xs disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs uppercase tracking-wider text-sunrise-heading/70">
              Page {page} of {lastPage}
            </span>
            <button
              type="button"
              disabled={page >= lastPage || loading}
              onClick={() => {
                setSelectedCategory("all");
                setPage((p) => p + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center rounded-none border border-sunrise-border px-5 py-3 font-medium text-sunrise-heading transition-colors hover:border-sunrise-accent hover:text-sunrise-accent disabled:cursor-not-allowed text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </section>

      {/* FOOTER CTA */}
      <section className="bg-sunrise-light px-6 py-20 text-center border-t border-sunrise-border">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">Experience Studio Pointe Apartments</p>
          <h2 className="font-display text-4xl sm:text-5xl text-sunrise-heading mb-6">
            Ready to find your new home?
          </h2>
          <p className="text-sm leading-7 text-sunrise-heading/80 mb-8 max-w-xl mx-auto">
            Explore our apartment homes in Hollywood.
            Contact our leasing team to arrange a personal tour.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center gap-3 rounded-none bg-sunrise-button px-6 py-3.5 font-medium text-sunrise-surface transition-colors hover:bg-sunrise-hover">
            Schedule a Tour
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

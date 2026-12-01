import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Eye,
  Heart,
  MessageSquare,
  Share2,
  Check,
  LoaderCircle,
  AlertCircle,
  Send,
  User as UserIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { api } from "../services/api";
import { getBlogImage } from "../utils/blogImage";
import { useAuth } from "../context/AuthContext";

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

const formatTimeAgo = (dateString) => {
  if (!dateString) return "";
  const d = new Date(dateString);
  const diffSec = Math.floor((new Date() - d) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return formatDate(dateString);
};

const getReadingTime = (content) => {
  if (!content) return "1 min read";
  const plain = content.replace(/<[^>]*>/g, " ").trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
};

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const reducedMotion = useReducedMotion();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  // Likes & Views state
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [viewsCount, setViewsCount] = useState(0);
  const [likeLoading, setLikeLoading] = useState(false);

  // Comments state
  const [comments, setComments] = useState([]);
  const [commentsCount, setCommentsCount] = useState(0);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchBlogAndInteractions = async () => {
      setLoading(true);
      setError("");
      setComments([]);
      setCommentError("");

      try {
        const res = await api.get(`/api/blogs/${slug}`);
        const payload = res.data ?? res;
        const data = payload.data ?? payload;

        if (active) {
          setBlog(data);
          setIsLiked(Boolean(data.is_liked));
          setLikesCount(data.likes_count ?? 0);
          setViewsCount(data.views_count ?? 0);
          setCommentsCount(data.comments_count ?? 0);
        }

        // Record view in the background
        try {
          const viewRes = await api.post(`/api/blogs/${slug}/view`);
          if (active && (viewRes?.data ?? viewRes)?.views_count != null) {
            setViewsCount((viewRes.data ?? viewRes).views_count);
          }
        } catch {
          // ignore view error
        }

        // Fetch comments
        if (!active) return;
        try {
          setCommentsLoading(true);
          const commRes = await api.get(`/api/blogs/${slug}/comments`);
          const commData = commRes.data ?? commRes;
          const list = Array.isArray(commData) ? commData : (commData.data || []);
          if (active) {
            setComments(list);
            if (commData.total !== undefined) {
              setCommentsCount(commData.total);
            }
          }
        } catch {
          // ignore comments fetch error
        } finally {
          if (active) setCommentsLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.status === 404
              ? "This journal article could not be found or has not been published yet."
              : "Unable to load article. Please try again."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBlogAndInteractions();

    return () => {
      active = false;
    };
  }, [slug]);

  // Handle Like toggle
  const handleLikeToggle = async () => {
    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    if (likeLoading) return;
    setLikeLoading(true);

    try {
      const res = await api.post(`/api/blogs/${slug}/like`);
      const data = res.data ?? res;
      setIsLiked(data.liked);
      setLikesCount(data.likes_count);
    } catch {
      // silently handle
    } finally {
      setLikeLoading(false);
    }
  };

  // Handle Comment Submission
  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || submittingComment) return;

    if (!user) {
      navigate("/login", { state: { from: location } });
      return;
    }

    setSubmittingComment(true);
    setCommentError("");

    try {
      const res = await api.post(`/api/blogs/${slug}/comments`, {
        content: newComment.trim(),
      });
      const data = res.data ?? res;
      const created = data.comment;

      setComments((prev) => [created, ...prev]);
      setCommentsCount((prev) => (data.comments_count ?? prev + 1));
      setNewComment("");
    } catch (err) {
      setCommentError(
        err.response?.data?.message ||
        err.response?.data?.errors?.content?.[0] ||
        "Could not post your comment. Please try again."
      );
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <main className="bg-sunrise-background min-h-[70vh] flex flex-col items-center justify-center gap-4 py-24">
        <LoaderCircle size={40} className="animate-spin text-sunrise-heading" />
        <p className="text-xs uppercase tracking-widest text-sunrise-text">
          Loading Article...
        </p>
      </main>
    );
  }

  if (error || !blog) {
    return (
      <main className="bg-sunrise-background min-h-[60vh] flex items-center justify-center px-6 py-24">
        <div className="max-w-md w-full border border-sunrise-border bg-sunrise-surface p-10 text-center rounded-none shadow-sm">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-red-50 text-red-600 rounded-none">
            <AlertCircle size={26} />
          </div>
          <h2 className="font-display text-3xl mb-3 text-sunrise-heading">
            Article Not Available
          </h2>
          <p className="text-sm leading-6 text-sunrise-text mb-6">
            {error || "The requested article does not exist."}
          </p>
          <Link
            to="/blog"
            className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-sunrise-button py-3 text-xs font-semibold uppercase tracking-wider text-sunrise-surface"
          >
            <ArrowLeft size={16} />
            Back to Studio Pointe Journal
          </Link>
        </div>
      </main>
    );
  }

  const imageUrl = getBlogImage(blog);

  const paragraphs = (blog.content || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="bg-sunrise-background text-sunrise-heading min-h-screen pb-24">
      {/* HEADER / BACK NAV */}
      <section className="relative isolate overflow-hidden border-b border-sunrise-border bg-sunrise-light">
        <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute -right-28 -top-36 h-[500px] w-[500px] text-sunrise-accent/25">
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={8 + i * 12} y={8 + i * 12} width={384 - i * 24} height={384 - i * 24} stroke="currentColor" strokeWidth="0.8" />
          ))}
        </svg>
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto max-w-5xl px-6 pb-12 pt-28 lg:px-10 lg:pb-20 lg:pt-36">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sunrise-text hover:text-sunrise-heading transition-colors mb-8"
          >
            <ArrowLeft size={15} />
            Back to Studio Pointe Journal
          </Link>

          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-sunrise-accent">Studio Pointe Apartments / The Journal</p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-sunrise-text mb-5">
            {blog.category && (
              <span className="bg-sunrise-button text-sunrise-surface text-[10px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-none">
                {blog.category}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {formatDate(blog.published_at || blog.created_at)}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {getReadingTime(blog.content)}
            </span>
            <span>·</span>
            {/* View count */}
            <span className="flex items-center gap-1.5 text-sunrise-heading/80 font-medium">
              <Eye size={14} />
              {viewsCount} {viewsCount === 1 ? "view" : "views"}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-[clamp(2.6rem,5.5vw,5.5rem)] text-sunrise-heading leading-[1.04] tracking-[-0.045em] break-words">
            {blog.title}
          </h1>

          {/* Author/Publication banner */}
          <div className="mt-8 pt-6 border-t border-sunrise-border flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-none bg-sunrise-button flex items-center justify-center font-display text-lg text-sunrise-surface font-semibold">
                SP
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-sunrise-heading">
                  Studio Pointe Apartments Editorial
                </p>
                <p className="text-[11px] text-sunrise-text">
                  Hollywood, California
                </p>
              </div>
            </div>

            {/* Interaction Buttons: Like & Share */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleLikeToggle}
                disabled={likeLoading}
                aria-pressed={isLiked}
                aria-label={isLiked ? "Unlike post" : "Like post"}
                className={`inline-flex items-center gap-2 rounded-none border px-4 py-2 text-xs font-semibold tracking-wider transition-all duration-200 ${
                  isLiked
                    ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                    : "border-sunrise-border bg-sunrise-surface text-sunrise-heading hover:bg-sunrise-border/40"
                }`}
              >
                <Heart
                  size={16}
                  className={`transition-transform duration-200 ${
                    isLiked
                      ? "fill-red-600 text-red-600 scale-110"
                      : "text-sunrise-text"
                  }`}
                />
                <span>{likesCount} {likesCount === 1 ? "Like" : "Likes"}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-none border border-sunrise-border bg-sunrise-surface px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:bg-sunrise-border/40 transition-colors"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-green-600" />
                    Copied Link
                  </>
                ) : (
                  <>
                    <Share2 size={14} />
                    Share
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ARTICLE BODY */}
      <article className="mx-auto max-w-5xl px-6 pt-10 lg:px-10 lg:pt-14">
        {/* Featured Image */}
        {imageUrl && (
          <div className="mb-12 border border-sunrise-border bg-sunrise-surface overflow-hidden rounded-none shadow-sunrise">
            <img
              src={imageUrl}
              alt={blog.title}
              className="w-full max-h-[560px] object-cover"
            />
          </div>
        )}

        {/* Excerpt callout */}
        {blog.excerpt && (
          <div className="mb-10 border-l-2 border-sunrise-accent bg-sunrise-light/70 p-6 sm:p-9 rounded-none">
            <p className="font-display text-xl sm:text-2xl italic leading-relaxed text-sunrise-heading/90">
              "{blog.excerpt}"
            </p>
          </div>
        )}

        {/* Article Content */}
        {blog.content && /<[a-z][\s\S]*>/i.test(blog.content) ? (
          <div
            className="rich-text-content break-words text-base sm:text-lg leading-8 text-sunrise-heading/85 [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-3xl [&_h3]:mt-8 [&_h3]:text-2xl [&_p]:mb-5 [&_a]:text-sunrise-accent [&_a]:underline [&_img]:max-w-full [&_img]:rounded-none [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        ) : (
          <div className="space-y-6 text-base sm:text-lg leading-8 text-sunrise-heading/85">
            {paragraphs.map((para, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>
        )}

        {/* Bottom divider and Like / Share bar */}
        <div className="mt-16 pt-8 border-t border-sunrise-border flex flex-wrap items-center justify-between gap-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:underline"
          >
            <ArrowLeft size={16} />
            Back to All Articles
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleLikeToggle}
              disabled={likeLoading}
              aria-pressed={isLiked}
              className={`inline-flex items-center gap-2 rounded-none border px-4 py-2.5 text-xs font-semibold tracking-wider transition-colors ${
                isLiked
                  ? "border-red-200 bg-red-50 text-red-600"
                  : "border-sunrise-border bg-sunrise-surface text-sunrise-heading hover:bg-sunrise-border/40"
              }`}
            >
              <Heart
                size={16}
                className={isLiked ? "fill-red-600 text-red-600" : ""}
              />
              <span>{isLiked ? "Liked" : "Like Article"} ({likesCount})</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-none border border-sunrise-border bg-sunrise-surface px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:bg-sunrise-border/40 transition-colors"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-green-600" />
                  Article URL Copied
                </>
              ) : (
                <>
                  <Share2 size={15} />
                  Share this Article
                </>
              )}
            </button>
          </div>
        </div>
      </article>

      {/* COMMENTS SECTION */}
      <section className="mx-auto max-w-4xl px-6 mt-16 pt-12 border-t border-sunrise-border">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-none bg-sunrise-button text-sunrise-surface">
              <MessageSquare size={18} />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-sunrise-heading">
                Community Discussion
              </h2>
              <p className="text-xs text-sunrise-text">
                {commentsCount} {commentsCount === 1 ? "thought shared" : "thoughts shared"}
              </p>
            </div>
          </div>
        </div>

        {/* Comment input form */}
        <div className="mb-10 rounded-none border border-sunrise-border bg-sunrise-surface p-6 shadow-sm">
          {user ? (
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div className="flex items-center gap-2.5 pb-2 text-xs font-medium text-sunrise-heading">
                <div className="flex h-7 w-7 items-center justify-center rounded-none bg-sunrise-button/10 text-sunrise-heading">
                  <UserIcon size={14} />
                </div>
                <span>Commenting as <strong className="font-semibold">{user.name}</strong></span>
              </div>

              {commentError && (
                <div className="flex items-center gap-2 rounded-none bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                  <AlertCircle size={15} className="shrink-0 text-red-500" />
                  <span>{commentError}</span>
                </div>
              )}

              <textarea
                rows={3}
                required
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts on this article..."
                className="w-full rounded-none border border-sunrise-border p-3.5 text-sm text-sunrise-heading placeholder:text-sunrise-muted transition-all focus:border-sunrise-heading focus:outline-none focus:ring-1 focus:ring-sunrise-heading"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submittingComment || !newComment.trim()}
                  className="inline-flex items-center gap-2 rounded-none bg-sunrise-button px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-sunrise-surface transition-all hover:bg-sunrise-hover disabled:opacity-50"
                >
                  {submittingComment ? (
                    <LoaderCircle size={15} className="animate-spin" />
                  ) : (
                    <>
                      <span>Post Comment</span>
                      <Send size={14} />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2 text-center sm:text-left">
              <div>
                <p className="text-sm font-semibold text-sunrise-heading">
                  Have thoughts to share?
                </p>
                <p className="text-xs text-sunrise-text">
                  Sign in or create a resident account to join the conversation.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  state={{ from: location }}
                  className="rounded-none border border-sunrise-heading px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:bg-sunrise-button/5 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  state={{ from: location }}
                  className="rounded-none bg-sunrise-button px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-sunrise-surface hover:bg-sunrise-hover transition-colors"
                >
                  Register
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Comments list */}
        {commentsLoading ? (
          <div className="flex justify-center py-8">
            <LoaderCircle size={28} className="animate-spin text-sunrise-text" />
          </div>
        ) : comments.length > 0 ? (
          <div className="space-y-4">
            {comments.map((comm) => (
              <div
                key={comm.id}
                className="rounded-none border border-sunrise-border bg-sunrise-surface p-5 shadow-xs transition-shadow hover:shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-none bg-sunrise-light font-semibold text-xs text-sunrise-heading">
                      {comm.user?.name ? comm.user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-sunrise-heading">
                        {comm.user?.name || "Anonymous Resident"}
                      </h4>
                      <p className="text-[11px] text-sunrise-text">
                        {formatTimeAgo(comm.created_at)}
                      </p>
                    </div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-sunrise-heading/85 pl-12 whitespace-pre-line">
                  {comm.content}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-none border border-dashed border-sunrise-border p-8 text-center text-sunrise-text">
            <MessageSquare size={28} className="mx-auto mb-2 opacity-40" />
            <p className="text-sm font-medium">No comments yet.</p>
            <p className="text-xs mt-1">Be the first to share your thoughts on this story!</p>
          </div>
        )}
      </section>

      {/* CALL TO ACTION */}
      <section className="mx-auto max-w-4xl px-6 mt-20">
        <div className="border border-sunrise-border bg-sunrise-light p-8 sm:p-12 text-center rounded-none">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-sunrise-accent">Visit Studio Pointe Apartments</p>
          <h3 className="font-display text-3xl sm:text-4xl text-sunrise-heading mb-4">
            Your next chapter begins at Studio Pointe.
          </h3>
          <p className="text-sm leading-7 text-sunrise-text max-w-lg mx-auto mb-8">
            Explore our comfortable apartment homes and welcoming community in Hollywood, California.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-none bg-sunrise-button px-7 py-3 text-xs font-semibold uppercase tracking-wider text-sunrise-surface hover:bg-sunrise-hover transition-colors"
          >
            Schedule a Personal Tour
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}

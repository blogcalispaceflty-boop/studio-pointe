import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Save,
  Send,
  CalendarClock,
  FileText,
  ImagePlus,
  Trash2,
  Eye,
  X,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Tag,
  Type,
  Link2,
  AlignLeft,
  LoaderCircle,
} from "lucide-react";

import { api } from "../services/api";
import { getBlogImage } from "../utils/blogImage";
import RichTextEditor from "../components/RichTextEditor.jsx";

const initialForm = {
  title: "",
  category: "",
  excerpt: "",
  content: "",
  publish_option: "draft",
  scheduled_at: "",
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const toLocalDateTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const pad = (num) => String(num).padStart(2, "0");

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}T` +
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}`
  );
};

const getMinimumDateTime = () =>
  toLocalDateTime(new Date());

function SectionLabel({ number, title, description }) {
  return (
    <div className="mb-8 border-b border-sunrise-border pb-6">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
        {number} / Blog Editor
      </p>

      <h2 className="font-display text-3xl text-sunrise-heading">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-7 text-sunrise-text">
          {description}
        </p>
      )}
    </div>
  );
}

function FieldLabel({ htmlFor, children, required }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.15em] text-sunrise-heading"
    >
      {children}
      {required && (
        <span className="ml-1 text-sunrise-accent">*</span>
      )}
    </label>
  );
}

function ErrorText({ message }) {
  if (!message) return null;

  return (
    <p className="mt-2 flex items-start gap-2 text-xs leading-5 text-red-600">
      <AlertCircle size={14} className="mt-0.5 shrink-0" />
      {message}
    </p>
  );
}

function FormInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  required = false,
  maxLength,
  icon: Icon,
  error,
}) {
  return (
    <div>
      <FieldLabel htmlFor={id} required={required}>
        {label}
      </FieldLabel>

      <div
        className={`flex items-center gap-3 rounded-none border bg-sunrise-background px-4 transition-colors focus-within:border-sunrise-heading ${
          error ? "border-red-400" : "border-sunrise-border"
        }`}
      >
        {Icon && (
          <Icon
            size={19}
            strokeWidth={1.7}
            className="shrink-0 text-sunrise-heading"
          />
        )}

        <input
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          className="h-14 min-w-0 w-full bg-transparent text-sm text-sunrise-heading outline-none placeholder:text-sunrise-muted"
        />
      </div>

      <ErrorText message={error} />
    </div>
  );
}

function PublishOption({
  value,
  selected,
  onChange,
  icon: Icon,
  title,
  description,
}) {
  const active = selected === value;

  return (
    <label
      className={`flex cursor-pointer items-start gap-4 rounded-none border p-5 focus-within:ring-2 focus-within:ring-sunrise-accent/30 transition-colors ${
        active
          ? "border-sunrise-heading bg-sunrise-light"
          : "border-sunrise-border bg-sunrise-surface hover:border-sunrise-accent"
      }`}
    >
      <input
        type="radio"
        name="publish_option"
        value={value}
        checked={active}
        onChange={() => onChange(value)}
        className="sr-only"
      />

      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-none ${
          active ? "bg-sunrise-primary" : "bg-sunrise-background"
        }`}
      >
        <Icon
          size={21}
          strokeWidth={1.8}
          className="text-sunrise-heading"
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-sunrise-heading">
          {title}
        </span>
        <span className="mt-2 block text-xs leading-6 text-sunrise-text">
          {description}
        </span>
      </span>

      <span
        className={`mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
          active
            ? "border-sunrise-heading"
            : "border-sunrise-line"
        }`}
      >
        {active && (
          <span className="h-2.5 w-2.5 rounded-full bg-sunrise-button" />
        )}
      </span>
    </label>
  );
}

export default function BlogForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [removeImage, setRemoveImage] = useState(false);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [previewOpen, setPreviewOpen] = useState(false);
  const [originalStatus, setOriginalStatus] = useState("draft");

  useEffect(() => {
    if (!previewOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [previewOpen]);

  // =========================
  // COMPUTED VALUES
  // =========================

  const slug = useMemo(
    () => slugify(form.title),
    [form.title]
  );

  const contentWords = useMemo(() => {
    if (!form.content) return 0;
    const plain = form.content.replace(/<[^>]*>/g, " ").trim();
    return plain ? plain.split(/\s+/).length : 0;
  }, [form.content]);

  const currentImage = imagePreview ||
    (removeImage ? "" : existingImage);

  // =========================
  // LOAD EXISTING BLOG
  // =========================

  useEffect(() => {
    if (!isEditing) return;

    let active = true;

    const fetchBlog = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          `/api/admin/blogs/${id}`
        );

        // Supports Axios and direct JSON helpers.
        const payload = response?.data ?? response;
        const blog = payload?.data ?? payload;

        if (!active) return;

        const isScheduled =
          blog.status === "scheduled" ||
          Boolean(blog.scheduled_at && new Date(blog.scheduled_at).getTime() > Date.now());

        const publishOption = isScheduled
          ? "publish_later"
          : blog.status === "published"
          ? "publish_now"
          : "draft";

        setForm({
          title: blog.title || "",
          category: blog.category || "",
          excerpt: blog.excerpt || "",
          content: blog.content || "",
          publish_option: publishOption,
          scheduled_at: toLocalDateTime(
            blog.scheduled_at
          ),
        });

        setOriginalStatus(blog.status || "draft");

        // Resolve featured image URL.
        setExistingImage(getBlogImage(blog) || "");
      } catch (err) {
        if (active) {
          setError(
            err?.response?.data?.message ||
            err?.message ||
            "Unable to load blog details."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBlog();

    return () => {
      active = false;
    };
  }, [id, isEditing]);

  // =========================
  // IMAGE PREVIEW CLEANUP
  // =========================

  useEffect(() => {
    if (!featuredImage) {
      setImagePreview("");
      return;
    }

    const url = URL.createObjectURL(featuredImage);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [featuredImage]);

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!IMAGE_TYPES.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        featured_image:
          "Only JPG, PNG, and WEBP images are allowed.",
      }));

      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setErrors((prev) => ({
        ...prev,
        featured_image:
          "Image must be smaller than 5 MB.",
      }));

      e.target.value = "";
      return;
    }

    setFeaturedImage(file);
    setRemoveImage(false);
    setErrors((prev) => ({
      ...prev,
      featured_image: "",
    }));
  };

  const clearImage = () => {
    setFeaturedImage(null);
    setRemoveImage(true);
    setImagePreview("");
  };

  // =========================
  // VALIDATION
  // =========================

  const validateForm = () => {
    const next = {};

    if (!form.title.trim()) {
      next.title = "Blog title is required.";
    }

    if (form.title.length > 255) {
      next.title = "Title cannot exceed 255 characters.";
    }

    if (form.excerpt.length > 500) {
      next.excerpt = "Excerpt cannot exceed 500 characters.";
    }

    const plainContent = form.content.replace(/<[^>]*>/g, " ").trim();
    if (!plainContent) {
      next.content = "Blog content is required.";
    }

    if (form.category.length > 100) {
      next.category = "Category cannot exceed 100 characters.";
    }

    if (form.publish_option === "publish_later") {
      if (!form.scheduled_at) {
        next.scheduled_at = "Select a publishing date and time.";
      } else {
        const scheduleTime = new Date(form.scheduled_at).getTime();
        if (Number.isNaN(scheduleTime)) {
          next.scheduled_at = "Please select a valid date and time.";
        } else if (scheduleTime <= Date.now()) {
          next.scheduled_at = "Choose a publishing time in the future.";
        }
      }
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  // =========================
  // SUBMIT FORM
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving || !validateForm()) return;

    setSaving(true);
    setError("");

    try {
      const data = new FormData();

      data.append("title", form.title.trim());
      data.append("category", form.category.trim());
      data.append("excerpt", form.excerpt.trim());
      data.append("content", form.content.trim());

      data.append("publish_option", form.publish_option);

      if (form.publish_option === "publish_now") {
        data.append("status", "published");
      } else if (form.publish_option === "publish_later") {
        data.append("status", "scheduled");
        const scheduleDate = new Date(form.scheduled_at);
        data.append(
          "scheduled_at",
          !Number.isNaN(scheduleDate.getTime())
            ? scheduleDate.toISOString()
            : form.scheduled_at
        );
      } else {
        data.append("status", "draft");
      }

      if (featuredImage) {
        data.append("featured_image", featuredImage);
      }

      // Requires backend support for removing images.
      if (isEditing && removeImage) {
        data.append("remove_featured_image", "1");
      }

      // Your existing admin controller uses POST
      // for both store and update.
      const endpoint = isEditing
        ? `/api/admin/blogs/${id}`
        : "/api/admin/blogs";

      await api.post(endpoint, data);

      navigate("/admin/blogs", {
        replace: true,
      });
    } catch (err) {
      const payload = err?.response?.data;

      if (payload?.errors) {
        const fieldErrors = {};

        Object.entries(payload.errors).forEach(
          ([field, messages]) => {
            fieldErrors[field] = Array.isArray(messages)
              ? messages[0]
              : String(messages);
          }
        );

        setErrors(fieldErrors);
      }

      setError(
        payload?.message ||
        err?.message ||
        "Unable to save blog. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // LOADING STATE
  // =========================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <LoaderCircle
          size={35}
          className="animate-spin text-sunrise-heading"
        />
        <p className="text-xs uppercase tracking-widest text-sunrise-text">
          Loading Blog Editor...
        </p>
      </div>
    );
  }

  // =========================
  // COMPONENT UI
  // =========================

  return (
    <div className="pb-20 text-sunrise-heading">

      {/* PAGE HEADER */}
      <div className="relative isolate mb-10 overflow-hidden rounded-none border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg aria-hidden="true" viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute -right-24 -top-44 -z-10 h-[440px] w-[440px] text-sunrise-accent/25">
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${20 + i * 30} 20V380 M20 ${20 + i * 30}H380`} stroke="currentColor" strokeWidth="0.8" />)}
        </svg>
        <Link
          to="/admin/blogs"
          className="mb-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-sunrise-text transition hover:text-sunrise-heading"
        >
          <ArrowLeft size={17} />
          Back to Blogs
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.23em] text-sunrise-accent">
              Studio Pointe Apartments / Blog Editor
            </p>

            <h1 className="font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-[1.08] tracking-tight">
              {isEditing ? "Edit" : "Create"}{" "}
              <span className="italic font-normal text-sunrise-accent">
                Blog Post.
              </span>
            </h1>

            <p className="mt-4 text-sm leading-7 text-sunrise-text">
              {isEditing
                ? "Update your article, image, and publishing settings."
                : "Write a new story for the Studio Pointe Journal and share it with your community."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-3 rounded-none border border-sunrise-border bg-sunrise-surface px-6 py-4 text-xs font-semibold uppercase tracking-wider transition hover:bg-sunrise-light"
          >
            <Eye size={18} className="text-sunrise-heading" />
            Preview Article
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3 border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          <AlertCircle size={20} className="shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_350px]">

          {/* ================= MAIN EDITOR ================= */}
          <div className="space-y-7">

            {/* BASIC INFORMATION */}
            <section className="rounded-none border border-sunrise-border bg-sunrise-surface shadow-none p-6 sm:p-9">
              <SectionLabel
                number="01"
                title="Article Details"
                description="Start with the essential information for your blog post."
              />

              <div className="space-y-7">

                {/* TITLE */}
                <FormInput
                  id="title"
                  label="Blog Title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter an engaging article title..."
                  required
                  maxLength={255}
                  icon={Type}
                  error={errors.title}
                />

                {/* SLUG PREVIEW */}
                <div>
                  <FieldLabel htmlFor="blog-slug">
                    URL Slug Preview
                  </FieldLabel>

                  <div className="flex items-center gap-3 rounded-none border border-sunrise-border bg-sunrise-background px-4">
                    <Link2
                      size={18}
                      className="shrink-0 text-sunrise-heading"
                    />

                    <input
                      id="blog-slug"
                      value={slug || "your-blog-title"}
                      readOnly
                      className="h-12 w-full bg-transparent text-xs text-sunrise-text outline-none"
                    />
                  </div>

                  <p className="mt-2 text-xs leading-6 text-sunrise-text">
                    This is a preview. Laravel generates
                    the final unique URL slug.
                  </p>
                </div>

                {/* CATEGORY */}
                <FormInput
                  id="category"
                  label="Category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Apartment Living, Hollywood, Community..."
                  maxLength={100}
                  icon={Tag}
                  error={errors.category}
                />

                {/* EXCERPT */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <FieldLabel htmlFor="excerpt">
                      Short Excerpt
                    </FieldLabel>

                    <span className="text-[11px] text-sunrise-text">
                      {form.excerpt.length}/500
                    </span>
                  </div>

                  <textarea
                    id="excerpt"
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    rows={4}
                    maxLength={500}
                    placeholder="Write a short introduction to your blog..."
                    className="w-full resize-y rounded-none border border-sunrise-border bg-sunrise-background px-5 py-4 text-sm leading-7 outline-none placeholder:text-sunrise-muted focus:border-sunrise-heading"
                  />

                  <ErrorText message={errors.excerpt} />
                </div>
              </div>
            </section>

            {/* CONTENT */}
            <section className="rounded-none border border-sunrise-border bg-sunrise-surface shadow-none p-6 sm:p-9">
              <SectionLabel
                number="02"
                title="Article Content"
                description="Write the main body of your article."
              />

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <FieldLabel htmlFor="content" required>
                    Blog Content
                  </FieldLabel>

                  <span className="flex items-center gap-2 text-[11px] text-sunrise-text">
                    <AlignLeft size={15} />
                    {contentWords} words
                  </span>
                </div>

                <RichTextEditor
                  value={form.content}
                  onChange={(html) => {
                    setForm((prev) => ({ ...prev, content: html }));
                    setErrors((prev) => ({ ...prev, content: "" }));
                  }}
                  placeholder="Start writing your blog post with rich formatting, headings, lists, and links..."
                />

                <ErrorText message={errors.content} />

               
              </div>
            </section>

            {/* FEATURED IMAGE */}
            <section className="rounded-none border border-sunrise-border bg-sunrise-surface shadow-none p-6 sm:p-9">
              <SectionLabel
                number="03"
                title="Featured Image"
                description="Add a visual that represents your article."
              />

              {currentImage ? (
                <div className="relative overflow-hidden rounded-none border border-sunrise-border">
                  <img
                    src={currentImage}
                    alt="Featured image preview"
                    className="h-[260px] w-full object-cover sm:h-[340px]"
                  />

                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute right-4 top-4 flex items-center gap-2 bg-sunrise-surface px-4 py-3 text-xs font-semibold text-red-600 shadow"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="featured_image"
                  className="flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-none border-2 border-dashed border-sunrise-border bg-sunrise-background p-8 text-center transition hover:border-sunrise-heading hover:bg-sunrise-light"
                >
                  <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-none bg-sunrise-light">
                    <ImagePlus
                      size={29}
                      className="text-sunrise-heading"
                    />
                  </span>

                  <p className="text-sm font-semibold">
                    Click to upload an image
                  </p>

                  <p className="mt-3 text-xs text-sunrise-text">
                    JPG, PNG or WEBP · Maximum 5 MB
                  </p>
                </label>
              )}

              <input
                id="featured_image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImage}
                className={currentImage ? "mt-4 block w-full text-xs" : "sr-only"}
              />

              <ErrorText message={errors.featured_image} />
            </section>
          </div>

          {/* ================= RIGHT SIDEBAR ================= */}
          <div className="space-y-7">

            {/* PUBLISH SETTINGS */}
            <section className="rounded-none border border-sunrise-border bg-sunrise-surface shadow-none p-6">
              <SectionLabel
                number="04"
                title="Publishing"
                description="Choose when your article goes live."
              />

              <div className="space-y-3">
                <PublishOption
                  value="draft"
                  selected={form.publish_option}
                  onChange={(value) =>
                    setForm((prev) => ({
                      ...prev,
                      publish_option: value,
                    }))
                  }
                  icon={Save}
                  title="Save as Draft"
                  description="Keep this article private until ready."
                />

                <PublishOption
                  value="publish_now"
                  selected={form.publish_option}
                  onChange={(value) =>
                    setForm((prev) => ({
                      ...prev,
                      publish_option: value,
                    }))
                  }
                  icon={Send}
                  title="Publish Now"
                  description="Make this article publicly available."
                />

                <PublishOption
                  value="publish_later"
                  selected={form.publish_option}
                  onChange={(value) =>
                    setForm((prev) => {
                      const next = { ...prev, publish_option: value };
                      if (!prev.scheduled_at) {
                        const inOneHour = new Date(Date.now() + 60 * 60 * 1000);
                        next.scheduled_at = toLocalDateTime(inOneHour);
                      }
                      return next;
                    })
                  }
                  icon={CalendarClock}
                  title="Schedule for Later"
                  description="Choose a future publishing date and time."
                />
              </div>

              {/* SCHEDULE DATE */}
              {form.publish_option === "publish_later" && (
                <div className="mt-6 border-t border-sunrise-border pt-6">
                  <FieldLabel htmlFor="scheduled_at" required>
                    Publish Date & Time
                  </FieldLabel>

                  <input
                    type="datetime-local"
                    id="scheduled_at"
                    name="scheduled_at"
                    value={form.scheduled_at}
                    min={getMinimumDateTime()}
                    onChange={handleChange}
                    className="h-13 w-full rounded-none border border-sunrise-border bg-sunrise-background px-3 py-3 text-sm outline-none focus:border-sunrise-heading"
                  />

                  <ErrorText message={errors.scheduled_at} />

                  <p className="mt-3 text-xs leading-6 text-sunrise-text">
                    Time is displayed in your device’s local timezone and sent to Laravel in UTC. Your backend must process scheduled posts.
                  </p>
                </div>
              )}

              {/* SAVE BUTTON */}
              <button
                type="submit"
                disabled={saving}
                className="group mt-8 flex min-h-14 w-full items-center justify-between gap-3 rounded-full bg-sunrise-button px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-sunrise-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>
                  {saving
                    ? "Saving..."
                    : form.publish_option === "draft"
                    ? "Save Draft"
                    : form.publish_option === "publish_now"
                    ? "Publish Blog"
                    : "Schedule Blog"}
                </span>

                {saving ? (
                  <LoaderCircle
                    size={19}
                    className="animate-spin"
                  />
                ) : (
                  <ArrowUpRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                )}
              </button>

              <Link
                to="/admin/blogs"
                className="mt-4 block py-3 text-center text-xs font-semibold uppercase tracking-wider text-sunrise-text hover:text-sunrise-heading"
              >
                Cancel
              </Link>
            </section>

            {/* CONTENT SUMMARY */}
            <section className="rounded-none border border-sunrise-border bg-sunrise-surface shadow-none p-6">
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
                Article Summary
              </p>

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs text-sunrise-text">
                    <Type size={16} className="text-sunrise-heading" />
                    Title
                  </span>
                  <span className="max-w-[150px] truncate text-xs font-semibold">
                    {form.title || "Untitled"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-xs text-sunrise-text">
                    <Tag size={16} className="text-sunrise-heading" />
                    Category
                  </span>
                  <span className="text-xs font-semibold">
                    {form.category || "None"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs text-sunrise-text">
                    <FileText size={16} className="text-sunrise-heading" />
                    Words
                  </span>
                  <span className="text-xs font-semibold">
                    {contentWords}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs text-sunrise-text">
                    <Clock3 size={16} className="text-sunrise-heading" />
                    Status
                  </span>
                  <span className="text-xs font-semibold capitalize">
                    {form.publish_option.replaceAll("_", " ")}
                  </span>
                </div>
              </div>

              {isEditing && (
                <div className="mt-7 flex items-start gap-2 border-t border-sunrise-border pt-5 text-xs text-sunrise-text">
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-sunrise-heading"
                  />
                  Previously saved as {originalStatus}.
                </div>
              )}
            </section>
          </div>
        </div>
      </form>

      {/* ================= ARTICLE PREVIEW ================= */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-sunrise-background"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-preview-title"
        >
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-sunrise-border bg-sunrise-surface px-6 py-5 sm:px-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sunrise-accent">
                Studio Pointe Apartments
              </p>
              <p className="mt-1 text-sm font-semibold">
                Article Preview
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-none bg-sunrise-light"
              aria-label="Close preview"
            >
              <X size={21} className="text-sunrise-heading" />
            </button>
          </div>

          <article className="mx-auto max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.23em] text-sunrise-accent">
              {form.category || "Studio Pointe Journal"}
            </p>

            <h2
              id="article-preview-title"
              className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[1.08] tracking-tight"
            >
              {form.title || "Your Article Title"}
            </h2>

            {form.excerpt && (
              <p className="mt-8 max-w-3xl text-lg leading-9 text-sunrise-text">
                {form.excerpt}
              </p>
            )}

            {currentImage && (
              <img
                src={currentImage}
                alt={form.title || "Article featured image"}
                className="mt-12 aspect-[16/9] w-full rounded-none object-cover"
              />
            )}

            <div className="mt-12 border-t border-sunrise-border pt-10">
              {form.content ? (
                <div
                  className="rich-text-content break-words text-base leading-9 text-sunrise-text"
                  dangerouslySetInnerHTML={{ __html: form.content }}
                />
              ) : (
                <p className="text-base text-sunrise-text italic">
                  Your article content will appear here.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="mt-12 inline-flex items-center gap-3 rounded-full bg-sunrise-button px-7 py-4 text-xs font-semibold uppercase tracking-wider text-white"
            >
              <ArrowLeft size={17} />
              Return to Editor
            </button>
          </article>
        </div>
      )}
    </div>
  );
}

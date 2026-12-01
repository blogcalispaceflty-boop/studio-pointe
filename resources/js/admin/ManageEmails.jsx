import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Mail,
  MailOpen,
  CalendarDays,
  Phone,
  User,
  X,
  ArrowUpRight,
  Inbox,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Clock3,
  Send,
  ChevronLeft,
  ChevronRight,
  Eye,
  AlertCircle,
  RotateCw,
} from "lucide-react";

import { api } from "../services/api";

const API_URL = "/api/admin/email-history";

const dateText = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
};

const deliveryStatus = (email) =>
  email.delivery_status || "not_attempted";

// ============================================
// DELIVERY STATUS BADGE
// ============================================


function DeliveryBadge({ status }) {
  const isSent = status === "sent";
  if (status !== "sent" && status !== "failed") {
    return <span className="inline-flex items-center gap-2 border border-sunrise-border bg-sunrise-light px-3 py-1 text-xs font-semibold text-sunrise-heading"><Clock3 size={14} /> Not Attempted</span>;
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-none px-3 py-1 text-xs font-semibold ${
        isSent
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {isSent ? (
        <>
          <CheckCircle2 size={14} />
          Sent
        </>
      ) : (
        <>
          <XCircle size={14} />
          Failed
        </>
      )}
    </span>
  );
}


// ============================================
// SUMMARY CARD
// ============================================

function SummaryCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-none border border-sunrise-border bg-sunrise-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-sunrise-text">
          {label}
        </p>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-sunrise-light">
          <Icon
            size={21}
            strokeWidth={1.8}
            style={{ color }}
          />
        </div>
      </div>

      <p className="mt-5 font-display text-4xl text-sunrise-heading">
        {value}
      </p>
    </div>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function ManageEmails() {
  const [emails, setEmails] = useState([]);
  const [selected, setSelected] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const [total, setTotal] = useState(0);

  const [sentCount, setSentCount] = useState(null);
  const [failedCount, setFailedCount] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [resending, setResending] = useState(false);
  const [resendFeedback, setResendFeedback] = useState(null);

  // ============================================
  // RESEND EMAIL NOTIFICATION
  // ============================================

  const resendEmail = async (emailId) => {
    if (resending) return;
    setResending(true);
    setResendFeedback(null);

    try {
      const response = await api.post(`${API_URL}/${emailId}/resend`);
      const updated = response.data?.data ?? response.data;

      setSelected(updated);
      setEmails((prev) =>
        prev.map((item) => (item.id === emailId ? updated : item))
      );
      await load(page);
      setResendFeedback({
        type: "success",
        message: response.data?.message || "Email notification resent successfully!",
      });
    } catch (err) {
      setResendFeedback({
        type: "error",
        message:
          err.response?.data?.message ||
          "Failed to send email. Check recipient and SMTP settings.",
      });
    } finally {
      setResending(false);
    }
  };

  // ============================================
  // LOAD EMAIL HISTORY
  // ============================================

  const load = async (requestedPage = page) => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(
        `${API_URL}?page=${requestedPage}`
      );

      const payload = response?.data ?? response;
      const records = payload?.data || [];

      setEmails(records);
      setLastPage(payload?.last_page || 1);
      setTotal(Number(payload?.total ?? 0));
      setSentCount(
        payload?.sent_count === undefined
          ? null
          : Number(payload.sent_count)
      );
      setFailedCount(
        payload?.failed_count === undefined
          ? null
          : Number(payload.failed_count)
      );
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        "Unable to load email history."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(page);
  }, [page]);

  // ============================================
  // OPEN MESSAGE / MARK AS READ
  // ============================================

  const openEmail = async (email) => {
    setSelected(email);
    setResendFeedback(null);

    if (!email.is_read) {
      try {
        await api.patch(
          `${API_URL}/${email.id}/read`
        );

        const updated = {
          ...email,
          is_read: true,
        };

        setSelected(updated);

        setEmails((previous) =>
          previous.map((item) =>
            item.id === email.id ? updated : item
          )
        );

   
      } catch {
        setError("Unable to mark message as read.");
      }
    }
  };

  // ============================================
  // FILTER EMAILS
  // ============================================

  const filtered = emails.filter((email) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      (email.name || "").toLowerCase().includes(query) ||
      (email.email || "").toLowerCase().includes(query) ||
      (email.subject || "").toLowerCase().includes(query) ||
      (email.message || "").toLowerCase().includes(query);

    const status = deliveryStatus(email);

    const matchesFilter =
      filter === "all" ||
      (filter === "read" && email.is_read) ||
      (filter === "sent" && status === "sent") ||
      (filter === "failed" && status === "failed") ||
      (filter === "not_attempted" &&
        status === "not_attempted");

    return matchesSearch && matchesFilter;
  });

  // ============================================
  // UI
  // ============================================

  return (
    <div className="pb-14 text-sunrise-heading">

      {/* PAGE HEADING */}
      <div className="relative isolate mb-9 flex flex-wrap items-end justify-between gap-6 overflow-hidden border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 text-sunrise-heading/15">
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={12 + i * 13} y={12 + i * 13} width={276 - i * 26} height={276 - i * 26} stroke="currentColor" strokeWidth="0.8" />)}
        </svg>
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-9 bg-sunrise-accent" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.23em] text-sunrise-gold">
              Studio Pointe Apartments / Communication
            </p>
          </div>

          <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
            Email{" "}
            <span className="italic text-sunrise-gold">
              History.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-7 text-sunrise-text">
            Monitor inquiries, outgoing notifications,
            and email sending failures.
          </p>
        </div>

        <button
          type="button"
          onClick={() => load(page)}
          disabled={loading}
          className="inline-flex items-center gap-3 rounded-none border border-sunrise-border bg-sunrise-surface px-5 py-3 text-xs font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          label="Total Inquiries"
          value={loading ? "—" : total}
          icon={Inbox}
          color="var(--color-sunrise-heading)"
        />

        <SummaryCard
          label="Notifications Sent"
          value={sentCount === null ? "—" : sentCount}
          icon={CheckCircle2}
          color="#287348"
        />

        <SummaryCard
          label="Sending Failed"
          value={failedCount === null ? "—" : failedCount}
          icon={XCircle}
          color="#a33c3c"
        />

      </div>

      {/* EMAIL CONTAINER */}
      <section className="overflow-hidden rounded-none border border-sunrise-border bg-sunrise-surface">

        {/* SEARCH AND FILTER */}
        <div className="flex flex-wrap gap-4 border-b border-sunrise-border p-5 sm:p-7">
          <div className="flex min-w-[200px] flex-1 items-center gap-3 rounded-none border border-sunrise-border bg-sunrise-background px-4">
            <Search
              size={19}
              className="shrink-0 text-sunrise-heading"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search messages..."
              className="h-12 w-full min-w-0 bg-transparent text-sm outline-none"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-12 rounded-none border border-sunrise-border bg-sunrise-background px-4 text-xs font-medium outline-none"
          >
            <option value="all">All Messages</option>
            <option value="sent">Sent</option>
            <option value="failed">Failed</option>
            <option value="not_attempted">
              Not Attempted
            </option>
          </select>
        </div>

        {error && (
          <p
            role="alert"
            className="m-5 rounded-none bg-red-50 p-4 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* EMAIL TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead className="bg-sunrise-light">
              <tr className="border-b border-sunrise-border">
                {[
                  "Sender",
                  "Subject",
                  "Delivery Status",

                  "Received",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-sunrise-text"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-sunrise-line">
              {!loading && filtered.map((email) => (
                <tr
                  key={email.id}
                  className="transition hover:bg-sunrise-background"
                >
                  {/* SENDER */}
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none bg-sunrise-light">
                        <Mail
                          size={19}
                          className="text-sunrise-heading"
                        />
                      </div>

                      <div>
                        <p className={`text-sm ${email.is_read
                            ? "font-medium"
                            : "font-bold"
                          }`}>
                          {email.name}
                        </p>

                        <p className="mt-1 max-w-[180px] truncate text-xs text-sunrise-muted">
                          {email.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* SUBJECT */}
                  <td className="px-6 py-5">
                    <p className="max-w-[220px] truncate text-sm font-medium">
                      {email.subject}
                    </p>

                    <p className="mt-2 max-w-[220px] truncate text-xs text-sunrise-muted">
                      {email.message}
                    </p>
                  </td>

                  {/* DELIVERY */}
                  <td className="px-6 py-5">
                    <DeliveryBadge
                      status={deliveryStatus(email)}
                      recipient={email.recipient_emails}
                    />
                  </td>

                  {/* DATE */}
                  <td className="whitespace-nowrap px-6 py-5 text-xs text-sunrise-text">
                    {dateText(email.created_at)}
                  </td>

                  {/* ACTION */}
                  <td className="px-6 py-5">
                    <button
                      type="button"
                      onClick={() => openEmail(email)}
                      title="View message"
                      className="flex h-10 w-10 items-center justify-center rounded-none border border-sunrise-border text-sunrise-heading hover:bg-sunrise-light"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {loading && (
            <div className="flex justify-center gap-3 py-12 text-sm text-sunrise-text">
              <RefreshCw
                size={19}
                className="animate-spin"
              />
              Loading email history...
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="py-16 text-center">
              <Inbox
                size={32}
                className="mx-auto mb-4 text-sunrise-heading"
              />
              <p className="font-display text-2xl">
                No messages found
              </p>
              <p className="mt-3 text-sm text-sunrise-muted">
                Try a different search or filter.
              </p>
            </div>
          )}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-wrap gap-3 items-center justify-between border-t border-sunrise-border bg-sunrise-background px-6 py-5">
          <span className="text-xs text-sunrise-muted">
            Page {page} of {lastPage} · {total} inquiries
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => p - 1)}
              className="flex h-10 items-center gap-1 rounded-none border border-sunrise-border px-3 text-xs disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <button
              type="button"
              disabled={page >= lastPage || loading}
              onClick={() => setPage((p) => p + 1)}
              className="flex h-10 items-center gap-1 rounded-none border border-sunrise-border px-3 text-xs disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* MESSAGE DETAILS PANEL */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex justify-end bg-black/40"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelected(null);
            }
          }}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-detail-title"
            className="h-full w-full max-w-[580px] overflow-y-auto bg-sunrise-surface p-6 shadow-2xl sm:p-10"
          >
            <div className="mb-9 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.2em] text-sunrise-gold">
                Inquiry Details
              </p>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                <X
                  size={23}
                  className="text-sunrise-heading"
                />
              </button>
            </div>

            <h2
              id="email-detail-title"
              className="font-display text-4xl leading-tight"
            >
              {selected.subject}
            </h2>

            {/* DELIVERY DETAILS */}
            <div className="mt-8 rounded-none border border-sunrise-border bg-sunrise-background p-5">
              <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-sunrise-text">
                  Notification Email Status
                </p>
                <Link
                  to="/admin/email-recipients"
                  className="text-[11px] font-medium text-sunrise-heading underline hover:text-sunrise-gold"
                >
                  Manage Recipients
                </Link>
              </div>

              <DeliveryBadge
                status={deliveryStatus(selected)}
                recipient={selected.recipient_emails}
              />

              {resendFeedback && (
                <div
                  className={`mt-4 flex items-start gap-2 rounded-none p-3 text-xs ${resendFeedback.type === "success"
                      ? "border border-green-200 bg-green-50 text-green-800"
                      : "border border-red-200 bg-red-50 text-red-700"
                    }`}
                >
                  {resendFeedback.type === "success" ? (
                    <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-green-600" />
                  ) : (
                    <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-500" />
                  )}
                  <span>{resendFeedback.message}</span>
                </div>
              )}

              <div className="mt-4 space-y-2 text-xs leading-6 text-sunrise-text">
                {selected.recipient_emails && (
                  <p className="flex items-start gap-2">
                    <Mail size={15} className="shrink-0 mt-1 text-sunrise-heading" />
                    <span>
                      Routed to: <strong className="text-sunrise-heading">{selected.recipient_emails}</strong>
                    </span>
                  </p>
                )}

                {selected.sent_at && (
                  <p className="flex items-center gap-2">
                    <Send size={15} className="shrink-0 text-sunrise-heading" />
                    <span>
                      Dispatched: <strong className="text-sunrise-heading">{dateText(selected.sent_at)}</strong>
                    </span>
                  </p>
                )}

                {selected.delivery_error && (
                  <div className="mt-2 rounded-none border border-red-200 bg-red-50/80 p-3 text-xs text-red-700">
                    <p className="font-semibold text-red-800">Dispatch Error:</p>
                    <p className="mt-1 font-mono text-[11px] break-all">{selected.delivery_error}</p>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-sunrise-border flex justify-end">
                <button
                  type="button"
                  disabled={resending}
                  onClick={() => resendEmail(selected.id)}
                  className="inline-flex items-center gap-2 rounded-none bg-sunrise-button px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-sunrise-hover disabled:opacity-60"
                >
                  <RotateCw size={14} className={resending ? "animate-spin" : ""} />
                  {resending ? "Sending Email..." : "Resend Email Notification"}
                </button>
              </div>
            </div>

            {/* SENDER DETAILS */}
            <div className="mt-8 space-y-6 border-y border-sunrise-border py-8">
              <div className="flex gap-4">
                <User
                  size={19}
                  className="text-sunrise-heading"
                />
                <span className="text-sm">
                  {selected.name}
                </span>
              </div>

              <div className="flex gap-4">
                <Mail
                  size={19}
                  className="shrink-0 text-sunrise-heading"
                />
                <span className="break-all text-sm">
                  {selected.email}
                </span>
              </div>

              {selected.phone && (
                <div className="flex gap-4">
                  <Phone
                    size={19}
                    className="text-sunrise-heading"
                  />
                  <span className="text-sm">
                    {selected.phone}
                  </span>
                </div>
              )}

              <div className="flex gap-4">
                <CalendarDays
                  size={19}
                  className="text-sunrise-heading"
                />
                <span className="text-sm">
                  {dateText(selected.created_at)}
                </span>
              </div>
            </div>

            {/* MESSAGE */}
            <div className="py-10">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sunrise-gold">
                Message
              </p>

              <p className="whitespace-pre-wrap break-words text-sm leading-8 text-sunrise-text">
                {selected.message}
              </p>
            </div>

            <a
              href={`mailto:${selected.email}?subject=${encodeURIComponent(
                `Re: ${selected.subject}`
              )}`}
              className="flex items-center justify-between rounded-none bg-sunrise-button px-6 py-5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Reply via Email
              <ArrowUpRight size={19} />
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}

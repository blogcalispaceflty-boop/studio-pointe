import React, { useEffect, useState } from "react";
import {
  Mail,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  User,
  AtSign,
  Briefcase,
  StickyNote,
  ToggleLeft,
  ToggleRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Shield,
  BellRing,
  BellOff,
  Users,
} from "lucide-react";
import { api } from "../services/api";

export default function ManageEmailRecipients() {
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null); // null = create, object = edit
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    is_active: true,
    receive_all_inquiries: true,
    notes: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Delete confirm
  const [deletingId, setDeletingId] = useState(null);

  // ========== FETCH ==========
  const fetchRecipients = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/admin/email-recipients");
      const payload = res.data ?? res;
      setRecipients(Array.isArray(payload) ? payload : payload.data || []);
    } catch {
      setError("Unable to load email recipients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipients();
  }, []);

  // ========== OPEN MODAL ==========
  const openCreate = () => {
    setEditing(null);
    setFormData({
      name: "",
      email: "",
      role: "",
      is_active: true,
      receive_all_inquiries: true,
      notes: "",
    });
    setFormErrors({});
    setShowModal(true);
  };

  const openEdit = (recipient) => {
    setEditing(recipient);
    setFormData({
      name: recipient.name || "",
      email: recipient.email || "",
      role: recipient.role || "",
      is_active: Boolean(recipient.is_active),
      receive_all_inquiries: Boolean(recipient.receive_all_inquiries),
      notes: recipient.notes || "",
    });
    setFormErrors({});
    setShowModal(true);
  };

  // ========== SAVE ==========
  const handleSave = async (e) => {
    e.preventDefault();
    if (formLoading) return;
    setFormLoading(true);
    setFormErrors({});
    setSuccess("");

    try {
      if (editing) {
        const res = await api.put(
          `/api/admin/email-recipients/${editing.id}`,
          formData
        );
        const updated = res.data?.recipient ?? res.data;
        setRecipients((prev) =>
          prev.map((r) => (r.id === editing.id ? { ...r, ...updated } : r))
        );
        setSuccess("Recipient updated successfully.");
      } else {
        const res = await api.post("/api/admin/email-recipients", formData);
        const created = res.data?.recipient ?? res.data;
        setRecipients((prev) => [...prev, created]);
        setSuccess("New recipient added successfully.");
      }
      setShowModal(false);
    } catch (err) {
      if (err.response?.data?.errors) {
        setFormErrors(err.response.data.errors);
      } else {
        setFormErrors({
          general: [
            err.response?.data?.message || "Failed to save. Please try again.",
          ],
        });
      }
    } finally {
      setFormLoading(false);
    }
  };

  // ========== TOGGLE ACTIVE ==========
  const handleToggle = async (recipient) => {
    setSuccess("");
    try {
      const res = await api.patch(
        `/api/admin/email-recipients/${recipient.id}/toggle`
      );
      const updated = res.data?.recipient ?? res.data;
      setRecipients((prev) =>
        prev.map((r) => (r.id === recipient.id ? { ...r, ...updated } : r))
      );
    } catch {
      setError("Could not toggle recipient status.");
    }
  };

  // ========== DELETE ==========
  const handleDelete = async (id) => {
    if (deletingId !== null || !window.confirm("Remove this email recipient?")) return;
    setError("");
    setSuccess("");
    setDeletingId(id);
    try {
      await api.delete(`/api/admin/email-recipients/${id}`);
      setRecipients((prev) => prev.filter((r) => r.id !== id));
      setSuccess("Recipient removed.");
    } catch {
      setError("Could not delete recipient.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // ========== UI ==========
  const activeCount = recipients.filter((r) => r.is_active).length;

  return (
    <div className="pb-16 text-sunrise-heading">
      {/* HEADER */}
      <div className="relative isolate mb-9 flex flex-wrap items-end justify-between gap-6 overflow-hidden rounded-none border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 text-sunrise-heading/15">
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={12 + i * 13} y={12 + i * 13} width={276 - i * 26} height={276 - i * 26} stroke="currentColor" strokeWidth="0.8" />)}
        </svg>
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-9 bg-sunrise-accent" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-sunrise-gold">
              Studio Pointe Apartments / Email Configuration
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.8rem,5vw,4.6rem)] leading-[1.08] tracking-tight">
            Email{" "}
            <span className="italic font-normal text-sunrise-gold">
              Recipients.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-7 text-sunrise-text">
            Configure who receives notification emails when visitors submit
            contact inquiries to Studio Pointe Apartments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchRecipients}
            disabled={loading}
            className="flex h-11 w-11 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface disabled:opacity-40"
            title="Refresh" aria-label="Refresh recipients"
          >
            <RefreshCw
              size={17}
              className={`text-sunrise-heading ${loading ? "animate-spin" : ""}`}
            />
          </button>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-3 rounded-none bg-sunrise-button px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-sunrise-hover"
          >
            <Plus size={18} />
            Add Recipient
          </button>
        </div>
      </div>

      {/* STATUS BAR */}
      <div className="mb-7 flex flex-wrap items-center gap-6 rounded-none border border-sunrise-border bg-sunrise-surface px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-none bg-sunrise-light">
            <Users size={20} className="text-sunrise-heading" />
          </div>
          <div>
            <p className="text-xs text-sunrise-text">Total Recipients</p>
            <p className="mt-0.5 font-display text-2xl font-semibold">
              {loading ? "—" : recipients.length}
            </p>
          </div>
        </div>

        <div className="h-10 w-px bg-sunrise-line" />

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-none bg-emerald-50">
            <Shield size={20} className="text-emerald-700" />
          </div>
          <div>
            <p className="text-xs text-sunrise-text">Active</p>
            <p className="mt-0.5 font-display text-2xl font-semibold text-emerald-700">
              {loading ? "—" : activeCount}
            </p>
          </div>
        </div>
      </div>

      {/* ALERTS */}
      {success && (
        <div className="mb-5 flex items-start gap-3 rounded-none border border-emerald-200 bg-emerald-50/90 p-4 text-xs font-medium text-emerald-800">
          <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
          <span>{success}</span>
          <button
            type="button"
            onClick={() => setSuccess("")}
            className="ml-auto text-emerald-600 hover:text-emerald-800"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-start gap-3 rounded-none border border-red-200 bg-red-50/90 p-4 text-xs font-medium text-red-700">
          <AlertCircle size={17} className="shrink-0 text-red-500" />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* RECIPIENTS LIST */}
      <div className="space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-none border border-sunrise-border bg-sunrise-surface py-16">
            <RefreshCw size={28} className="animate-spin text-sunrise-text" />
            <p className="text-xs uppercase tracking-widest text-sunrise-text">
              Loading recipients...
            </p>
          </div>
        ) : recipients.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-none border border-dashed border-sunrise-border bg-sunrise-surface py-16 text-center">
            <Mail size={36} className="text-sunrise-gold" />
            <p className="text-sm font-semibold text-sunrise-heading">
              No email recipients configured
            </p>
            <p className="text-xs text-sunrise-text">
              Add your first recipient to route inquiry notifications.
            </p>
            <button
              type="button"
              onClick={openCreate}
              className="mt-3 inline-flex items-center gap-2 rounded-none bg-sunrise-button px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-sunrise-hover"
            >
              <Plus size={15} />
              Add First Recipient
            </button>
          </div>
        ) : (
          recipients.map((r) => (
            <div
              key={r.id}
              className={`flex flex-wrap items-center gap-5 rounded-none border bg-sunrise-surface p-5 shadow-xs transition-all sm:p-6 ${
                r.is_active
                  ? "border-sunrise-border hover:shadow-sm"
                  : "border-sunrise-border opacity-70"
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-none text-sm font-bold ${
                  r.is_active
                    ? "bg-sunrise-button text-white"
                    : "bg-sunrise-light text-sunrise-text"
                }`}
              >
                {r.name ? r.name.charAt(0).toUpperCase() : "?"}
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-sunrise-heading">
                    {r.name}
                  </h3>
                  {r.role && (
                    <span className="rounded-none bg-sunrise-background px-2.5 py-1 text-[10px] font-medium text-sunrise-gold">
                      {r.role}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-none px-2.5 py-1 text-[10px] font-semibold ${
                      r.is_active
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-[#f4eee2] text-[#956f37]"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {r.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="mt-1.5 break-all text-xs text-sunrise-text">{r.email}</p>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-sunrise-text">
                  {r.receive_all_inquiries ? (
                    <span className="flex items-center gap-1">
                      <BellRing size={12} /> Receives all inquiries
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <BellOff size={12} /> Selective notifications
                    </span>
                  )}
                  {r.notes && (
                    <>
                      <span>·</span>
                      <span className="max-w-[280px] truncate">{r.notes}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggle(r)}
                  title={r.is_active ? "Deactivate" : "Activate"} aria-label={r.is_active ? `Deactivate ${r.name}` : `Activate ${r.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface text-sunrise-heading hover:bg-sunrise-background transition"
                >
                  {r.is_active ? (
                    <ToggleRight size={18} className="text-emerald-600" />
                  ) : (
                    <ToggleLeft size={18} className="text-sunrise-muted" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(r)}
                  title="Edit" aria-label={`Edit ${r.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-sunrise-border bg-sunrise-surface text-sunrise-heading hover:bg-sunrise-background transition"
                >
                  <Pencil size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(r.id)}
                  disabled={deletingId !== null}
                  title="Delete" aria-label={`Delete ${r.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-none border border-red-200 bg-sunrise-surface text-red-600 hover:bg-red-50 transition disabled:opacity-40"
                >
                  {deletingId === r.id ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={15} />
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-sunrise-button/40 p-4 backdrop-blur-sm">
          <div role="dialog" aria-modal="true" aria-labelledby="recipient-dialog-title" className="relative max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-none border border-sunrise-border bg-sunrise-surface p-7 shadow-2xl sm:p-9">
            <button
              type="button"
              disabled={formLoading}
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-none text-sunrise-text hover:bg-sunrise-background hover:text-sunrise-heading"
            >
              <X size={18} />
            </button>

            <h2 id="recipient-dialog-title" className="font-display text-2xl font-semibold text-sunrise-heading">
              {editing ? "Edit Recipient" : "Add New Recipient"}
            </h2>
            <p className="mt-1 text-xs text-sunrise-text">
              {editing
                ? "Update the details for this email recipient."
                : "Add a new person who will receive inquiry notification emails."}
            </p>

            {formErrors.general && (
              <div className="mt-4 flex items-start gap-2 rounded-none border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle size={15} className="shrink-0 text-red-500" />
                <span>{formErrors.general[0]}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              {/* Name */}
              <div>
                <label htmlFor="recipient-name" className="block text-xs font-semibold uppercase tracking-wider text-sunrise-heading">
                  Full Name
                </label>
                <div className="relative mt-1.5">
                  <User
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sunrise-muted"
                  />
                  <input
                    type="text"
                    id="recipient-name" name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Leasing Office"
                    className={`w-full rounded-none border py-3 pl-10 pr-4 text-sm text-sunrise-heading transition-all focus:outline-none focus:ring-1 ${
                      formErrors.name
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-sunrise-border focus:border-sunrise-heading focus:ring-sunrise-heading"
                    }`}
                  />
                </div>
                {formErrors.name && (
                  <p className="mt-1 text-xs text-red-600">
                    {formErrors.name[0]}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="recipient-email" className="block text-xs font-semibold uppercase tracking-wider text-sunrise-heading">
                  Email Address
                </label>
                <div className="relative mt-1.5">
                  <AtSign
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sunrise-muted"
                  />
                  <input
                    type="email"
                    id="recipient-email" name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="recipient@example.com"
                    className={`w-full rounded-none border py-3 pl-10 pr-4 text-sm text-sunrise-heading transition-all focus:outline-none focus:ring-1 ${
                      formErrors.email
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                        : "border-sunrise-border focus:border-sunrise-heading focus:ring-sunrise-heading"
                    }`}
                  />
                </div>
                {formErrors.email && (
                  <p className="mt-1 text-xs text-red-600">
                    {formErrors.email[0]}
                  </p>
                )}
              </div>

              {/* Role */}
              <div>
                <label htmlFor="recipient-role" className="block text-xs font-semibold uppercase tracking-wider text-sunrise-heading">
                  Role / Department
                </label>
                <div className="relative mt-1.5">
                  <Briefcase
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sunrise-muted"
                  />
                  <input
                    type="text"
                    id="recipient-role" name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="e.g. Leasing, Management, Maintenance"
                    className="w-full rounded-none border border-sunrise-border py-3 pl-10 pr-4 text-sm text-sunrise-heading transition-all focus:border-sunrise-heading focus:outline-none focus:ring-1 focus:ring-sunrise-heading"
                  />
                </div>
              </div>

              {/* Toggles Row */}
              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-sunrise-heading/20 text-sunrise-heading focus:ring-sunrise-heading"
                  />
                  <span className="text-xs text-sunrise-heading">Active</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    name="receive_all_inquiries"
                    checked={formData.receive_all_inquiries}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-sunrise-heading/20 text-sunrise-heading focus:ring-sunrise-heading"
                  />
                  <span className="text-xs text-sunrise-heading">
                    Receive all inquiries
                  </span>
                </label>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="recipient-notes" className="block text-xs font-semibold uppercase tracking-wider text-sunrise-heading">
                  Notes <span className="text-sunrise-muted">(Optional)</span>
                </label>
                <div className="relative mt-1.5">
                  <StickyNote
                    size={15}
                    className="pointer-events-none absolute left-3.5 top-3.5 text-sunrise-muted"
                  />
                  <textarea
                    id="recipient-notes" name="notes"
                    rows={2}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Internal notes about this recipient..."
                    className="w-full rounded-none border border-sunrise-border py-3 pl-10 pr-4 text-sm text-sunrise-heading transition-all focus:border-sunrise-heading focus:outline-none focus:ring-1 focus:ring-sunrise-heading"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={formLoading}
              onClick={() => setShowModal(false)}
                  className="rounded-none border border-sunrise-border px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-sunrise-heading hover:bg-sunrise-background transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="inline-flex items-center gap-2 rounded-none bg-sunrise-button px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-sunrise-hover disabled:opacity-60"
                >
                  {formLoading ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <Save size={14} />
                  )}
                  {editing ? "Save Changes" : "Add Recipient"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

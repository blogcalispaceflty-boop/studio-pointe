import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { KeyRound, Lock, Eye, EyeOff, CheckCircle2, AlertCircle, ShieldCheck, ArrowUpRight, LoaderCircle } from "lucide-react";
import { api } from "../services/api";

const initialForm = { current_password: "", password: "", password_confirmation: "" };
const firstError = (value) => Array.isArray(value) ? value[0] : value;

function PasswordField({ name, label, value, onChange, error, loading }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="min-w-0">
      <label htmlFor={name} className="mb-3 block text-[11px] font-semibold uppercase tracking-wider text-sunrise-heading">{label}</label>
      <div className={`flex items-center gap-3 border bg-sunrise-background px-4 transition focus-within:ring-2 focus-within:ring-sunrise-accent/30 ${error ? "border-red-400" : "border-sunrise-border focus-within:border-sunrise-heading"}`}>
        <Lock size={18} strokeWidth={1.5} className="shrink-0 text-sunrise-muted" />
        <input id={name} name={name} type={visible ? "text" : "password"} required value={value} onChange={onChange} disabled={loading} autoComplete={name === "current_password" ? "current-password" : "new-password"} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} placeholder={label} className="h-14 min-w-0 flex-1 bg-transparent text-sm text-sunrise-heading outline-none placeholder:text-sunrise-muted" />
        <button type="button" aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`} aria-pressed={visible} onClick={() => setVisible(v => !v)} className="flex h-10 w-10 shrink-0 items-center justify-center text-sunrise-muted hover:bg-sunrise-light hover:text-sunrise-heading">
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      {error && <p id={`${name}-error`} className="mt-2 text-xs text-red-700">{firstError(error)}</p>}
    </div>
  );
}

export default function ChangePassword() {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const reduced = useReducedMotion();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: null, general: null, ...(name === "password" ? { password_confirmation: null } : {}) }));
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setSuccess("");
    const next = {};
    if (formData.password.length < 8) next.password = ["Use at least 8 characters."];
    if (formData.password !== formData.password_confirmation) next.password_confirmation = ["Passwords do not match."];
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      const res = await api.post("/api/admin/change-password", formData);
      const payload = res?.data ?? res;
      if (payload?.success === false || payload?.status === "failed") {
        setErrors({ general: [payload.message || "Unable to update password."] });
        return;
      }
      setSuccess(payload?.message || "Password updated successfully.");
      setFormData({ ...initialForm });
    } catch (err) {
      setErrors(err.response?.data?.errors || { general: [err.response?.data?.message || "Failed to change password. Please try again."] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5 }} className="mx-auto max-w-5xl space-y-6 text-sunrise-heading">
      <header className="relative isolate overflow-hidden border border-sunrise-border bg-sunrise-primary p-6 sm:p-9">
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 -z-10 w-64 text-sunrise-heading/10">
          <rect x="10" y="10" width="280" height="280" stroke="currentColor" />
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${20+i*28} 10V290 M10 ${20+i*28}H290`} stroke="currentColor" />)}
        </svg>
        <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center bg-sunrise-heading text-white"><KeyRound size={23} /></span><span className="text-[10px] font-semibold uppercase tracking-widest">Studio Pointe / Administration</span></div>
        <h1 className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">Account <span className="italic text-sunrise-gold">security.</span></h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-sunrise-text">Update your administrator password to protect your management workspace.</p>
      </header>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="min-w-0 border border-sunrise-border bg-white p-5 sm:p-8">
          <div className="mb-7 border-b border-sunrise-border pb-5"><p className="text-[10px] font-semibold uppercase tracking-widest text-sunrise-gold">01 / Credentials</p><h2 className="mt-2 font-display text-3xl">Change password</h2></div>
          {success && <div role="status" className="mb-5 flex items-start gap-3 border-l-4 border-green-600 bg-green-50 p-4 text-sm text-green-800"><CheckCircle2 size={19} className="shrink-0" />{success}</div>}
          {errors.general && <div role="alert" className="mb-5 flex items-start gap-3 border-l-4 border-red-500 bg-red-50 p-4 text-sm text-red-700"><AlertCircle size={19} className="shrink-0" />{firstError(errors.general)}</div>}
          <form onSubmit={handleSubmit} aria-busy={loading} className="space-y-6">
            {[["current_password", "Current password"], ["password", "New password"], ["password_confirmation", "Confirm new password"]].map(([name, label]) => <PasswordField key={name} name={name} label={label} value={formData[name]} onChange={handleChange} error={errors[name]} loading={loading} />)}
            <button type="submit" disabled={loading} className="group flex w-full items-center justify-between gap-3 bg-sunrise-heading p-2 pl-5 text-sm font-semibold text-white transition hover:bg-sunrise-hover disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Updating password..." : "Update password"}
              <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-sunrise-primary text-sunrise-heading">{loading ? <LoaderCircle size={21} className="animate-spin" /> : <ArrowUpRight size={21} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}</span>
            </button>
          </form>
        </section>
        <aside className="border border-sunrise-border bg-sunrise-light p-6">
          <span className="flex h-12 w-12 items-center justify-center bg-sunrise-primary"><ShieldCheck size={25} strokeWidth={1.5} /></span>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-widest text-sunrise-gold">02 / Password guidance</p>
          <h2 className="mt-2 font-display text-2xl">Keep it protected.</h2>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-sunrise-text">
            {["Use a long, unique password (preferably 15 or more characters).", "Avoid reusing passwords from other accounts.", "Use a password manager to generate and store your credentials."].map(text => <li key={text} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-sunrise-gold" />{text}</li>)}
          </ul>
          <div className="mt-6 border-t border-sunrise-border pt-4 text-xs text-sunrise-text">Studio Pointe Apartments · Administrator workspace</div>
        </aside>
      </div>
    </motion.div>
  );
}

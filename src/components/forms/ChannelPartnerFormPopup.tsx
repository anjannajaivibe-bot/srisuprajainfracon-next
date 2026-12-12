"use client";

import { chooseLeadAttempt, type LeadAttemptState } from "@/lib/durable-lead-attempt";

import { useEffect, useRef, useState } from "react";
import { Handshake, Phone, X } from "lucide-react";
import { classifyLeadFormResponse, MIN_LEAD_FORM_COMPLETION_MS } from "@/lib/lead-form-validation";

const HR_PHONE_DISPLAY = "+91 90529 96161";
const HR_PHONE_NUMBER = "+919052996161";

export default function ChannelPartnerFormPopup() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());
  const leadAttempt = useRef<LeadAttemptState>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    const handleOpen = () => {
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      setSubmitted(false);
      setError("");
      setFormStartedAt(Date.now());
    };
    window.addEventListener("open-channel-partner-form", handleOpen);
    return () => window.removeEventListener("open-channel-partner-form", handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLInputElement>("#partner-name")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
      if (event.key !== "Tab" || !dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), a[href]"));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      const wrapBackward = event.shiftKey && (active === first || !dialog.contains(active));
      const wrapForward = !event.shiftKey && (active === last || !dialog.contains(active));
      if (wrapBackward || wrapForward) {
        event.preventDefault();
        (wrapBackward ? last : first).focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus();
      triggerRef.current = null;
    };
  }, [open]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setError("");
    setSubmitted(false);
    window.dispatchEvent(new CustomEvent("supraja:analytics", { detail: { event_type: "form_submit_attempt", element_type: "form", element_id: "channel-partner-form", link_text: "channel-partner-form" } }));
    try {
      const remaining = MIN_LEAD_FORM_COMPLETION_MS + 100 - (Date.now() - formStartedAt);
      if (remaining > 0) await new Promise((resolve) => window.setTimeout(resolve, remaining));
      const payload = {
          name: form.name,
          phone: form.phone,
          email: form.email,
          project: "Channel Partner",
          message: "Interested in joining Sri Supraja Infracon as a channel partner.",
          source: "channel-partner-form",
          website: "",
          formStartedAt,
      };
      const attempt = chooseLeadAttempt(leadAttempt.current, payload);
      leadAttempt.current = attempt;
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, requestKey: attempt.key }),
      });
      const result = classifyLeadFormResponse(response.ok, response.status, await response.json().catch(() => null));
      if (!result.saved) {
        if (result.reason === "http_400_invalid_form_timing") setFormStartedAt(Date.now());
        throw new Error(result.message);
      }
      // Record only the successful partner conversion, never the submitted PII.
      window.dispatchEvent(new CustomEvent("supraja:analytics", {
        detail: {
          event_type: "channel_partner_form_submit_success",
          element_type: "form",
          element_id: "channel-partner-form",
          link_text: "channel-partner-form",
        },
      }));
      setSubmitted(true);
      leadAttempt.current = null;
      setForm({ name: "", phone: "", email: "" });
      setFormStartedAt(Date.now());
    } catch (err) {
      window.dispatchEvent(new CustomEvent("supraja:analytics", { detail: { event_type: "form_submit_error", element_type: "form", element_id: "channel-partner-form", link_text: "channel-partner-form" } }));
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div ref={dialogRef} className="fixed inset-0 z-[10020] flex items-center justify-center bg-slate-950/65 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="channel-partner-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200" aria-label="Close channel partner form"><X size={18} /></button>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800"><Handshake size={22} /></div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Channel Partner</p>
        <h2 id="channel-partner-title" className="mt-2 font-display text-2xl font-bold text-slate-950">Join as a Channel Partner</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Enter your details. We will call you and explain the projects, benefits and how to get started.</p>

        <form onSubmit={submit} data-clarity-mask="true" className="mt-6 space-y-4">
          <div><label htmlFor="partner-name" className="mb-1.5 block text-sm font-semibold text-slate-800">Name *</label><input id="partner-name" value={form.name} onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))} required minLength={2} maxLength={100} autoComplete="name" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100" placeholder="Your full name" /></div>
          <div><label htmlFor="partner-phone" className="mb-1.5 block text-sm font-semibold text-slate-800">Mobile Number *</label><input id="partner-phone" type="tel" value={form.phone} onChange={(e) => setForm((current) => ({ ...current, phone: e.target.value }))} required minLength={10} maxLength={18} inputMode="tel" autoComplete="tel" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100" placeholder="10-digit mobile number" /></div>
          <div><label htmlFor="partner-email" className="mb-1.5 block text-sm font-semibold text-slate-800">Email *</label><input id="partner-email" type="email" value={form.email} onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))} required maxLength={254} autoComplete="email" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100" placeholder="you@example.com" /></div>
          <button type="submit" disabled={loading} className="w-full rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Submitting..." : "Join Now"}</button>
          {submitted && <div role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-700">Thank you. We have received your details and will contact you shortly.</div>}
          {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">{error}</div>}
        </form>

        <div className="mt-5 border-t border-slate-200 pt-4 text-center">
          <p className="text-sm font-bold text-slate-950">Anjan Margam</p>
          <p className="text-xs font-medium text-slate-500">HR Manager</p>
          <a href={`tel:${HR_PHONE_NUMBER}`} className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-slate-800 transition hover:text-amber-700"><Phone size={15} /> {HR_PHONE_DISPLAY}</a>
        </div>
      </div>
    </div>
  );
}

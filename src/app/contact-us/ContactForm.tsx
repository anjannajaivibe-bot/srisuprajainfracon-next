"use client";

import { chooseLeadAttempt, type LeadAttemptState } from "@/lib/durable-lead-attempt";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { readEnquiryContext } from "@/lib/enquiry-context";
import { projectWhatsapp } from "@/lib/whatsapp-links";
import {
  classifyLeadFormResponse,
  LEAD_NETWORK_ERROR,
  MIN_LEAD_FORM_COMPLETION_MS,
  prepareLeadContact,
} from "@/lib/lead-form-validation";

type ContactFormProps = {
  onSaved?: (reference: string) => void;
  buttonLabel?: string;
  source?: string;
  formId?: string;
  eyebrow?: string;
  title?: string;
  compact?: boolean;
  useLinkContext?: boolean;
};

const UTM_KEY = "supraja_click_utm";

const clip = (value: string | null | undefined, max: number) =>
  (value || "").trim().slice(0, max);

function getLeadAttribution() {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  let stored: Record<string, string | null> = {};

  try {
    stored = JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}");
  } catch {
    stored = {};
  }

  const gclid = clip(params.get("gclid") || stored.gclid, 200);
  const campaignId = clip(
    params.get("gad_campaignid") ||
      params.get("utm_campaign_id") ||
      stored.utm_campaign_id,
    120,
  );

  return {
    utm_source:
      clip(params.get("utm_source") || stored.utm_source, 120) ||
      (gclid ? "google" : ""),
    utm_medium:
      clip(params.get("utm_medium") || stored.utm_medium, 120) ||
      (gclid ? "cpc" : ""),
    utm_campaign:
      clip(params.get("utm_campaign") || stored.utm_campaign, 120) ||
      clip(campaignId ? `google-ads-${campaignId}` : "", 120),
    utm_content: clip(params.get("utm_content") || stored.utm_content, 120),
    utm_term: clip(params.get("utm_term") || stored.utm_term, 120),
    utm_campaign_id: campaignId,
    gclid,
  };
}

export default function ContactForm({
  source = "website-contact-form",
  formId = "website-contact-form",
  eyebrow = "Enquiry Form",
  title = "Request Site Visit / Project Details",
  compact = false, onSaved, buttonLabel,
  useLinkContext = false,
}: ContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    projectInterest: "",
    email: "",
    comments: ""
  });

  const [intent, setIntent] = useState("");
  const initialProject = useRef("");
  const projectChanged = useRef(false);
  const submissionSource = intent === "site-visit" ? "website-site-visit-form" : source;

  useEffect(() => {
    if (!useLinkContext) return;
    const syncLink = () => {
      const context = readEnquiryContext(new URLSearchParams(window.location.search));
      initialProject.current = context.project;
      setIntent(context.intent);
      if (!projectChanged.current) {
        setForm((current) => ({ ...current, projectInterest: context.project }));
      }
    };
    const frame = window.requestAnimationFrame(syncLink);
    window.addEventListener("popstate",syncLink);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("popstate",syncLink);
    };
  }, [useLinkContext]);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());
  const leadAttempt = useRef<LeadAttemptState>(null);
  const pathname = usePathname();
  const whatsapp = projectWhatsapp(pathname || "");
  const formRef = useRef<HTMLFormElement>(null);
  const fieldId = useId();
  const submissionInFlight = useRef(false);
  const viewTracked = useRef(false);
  const startTracked = useRef(false);

  const trackFormEvent = useCallback((eventType: string, reason?: string) => {
    if (typeof window === "undefined") return;

    window.dispatchEvent(
      new CustomEvent("supraja:analytics", {
        detail: {
          event_type: eventType,
          link_text: reason ? `${submissionSource}:${reason}` : submissionSource,
          element_type: "form",
          element_id: formId,
        },
      }),
    );
  }, [formId, submissionSource]);

  useEffect(() => {
    const element = formRef.current;
    if (!element || viewTracked.current) return;

    if (!("IntersectionObserver" in window)) {
      viewTracked.current = true;
      trackFormEvent("form_view");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.35)) {
          viewTracked.current = true;
          trackFormEvent("form_view");
          observer.disconnect();
        }
      },
      { threshold: [0.35] },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [trackFormEvent]);

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    if (!startTracked.current) {
      startTracked.current = true;
      setFormStartedAt(Date.now());
      trackFormEvent("form_start");
    }

    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submissionInFlight.current) return;

    setSubmitted(false);
    setError("");
    const prepared = prepareLeadContact(form.name, form.phone);
    if (!prepared.ok) {
      setError(prepared.message);
      trackFormEvent("form_validation_error", prepared.reason);
      return;
    }

    submissionInFlight.current = true;
    setLoading(true);
    trackFormEvent("form_submit_attempt");
    let failureCode = "network_or_client_error";

    try {
      const elapsed = Date.now() - formStartedAt;
      const timingDelay = MIN_LEAD_FORM_COMPLETION_MS + 100 - elapsed;
      if (timingDelay > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, timingDelay));
      }

      const payload = {
          name: prepared.name,
          phone: prepared.phone,
          email: form.email.trim(),
          message: form.comments,
          project: form.projectInterest || getProjectName(pathname || ""),
          source: submissionSource,
          website: "",
          formStartedAt,
          ...getLeadAttribution(),
      };
      const attempt = chooseLeadAttempt(leadAttempt.current, payload);
      leadAttempt.current = attempt;
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(18000),
        body: JSON.stringify({ ...payload, requestKey: attempt.key }),
      });

      const receipt = await response.json().catch(() => null);
      const result = classifyLeadFormResponse(
        response.ok,
        response.status,
        receipt,
      );
      if (!result.saved) {
        failureCode = result.reason;
        if (result.reason === "http_400_invalid_form_timing") {
          setFormStartedAt(Date.now());
        }
        throw new Error(result.message);
      }

      trackFormEvent("form_submit_success");
      setSubmitted(true);
      onSaved?.(receipt.reference || "");
      leadAttempt.current = null;

      setForm({
        name: "",
        phone: "",
        projectInterest: initialProject.current,
        email: "",
        comments: "",
      });
      setFormStartedAt(Date.now());
      startTracked.current = false;

      setTimeout(() => {
        setSubmitted(false);
      }, 15000);
    } catch (err) {
      trackFormEvent("form_submit_error", failureCode);
      setError(
        failureCode === "network_or_client_error"
          ? LEAD_NETWORK_ERROR
          : err instanceof Error ? err.message : LEAD_NETWORK_ERROR,
      );
    } finally {
      submissionInFlight.current = false;
      setLoading(false);
    }
  };

  return (
    <form
      ref={formRef}
      data-clarity-mask="true"
      id={formId}
      onSubmit={handleSubmit}
      onInvalidCapture={(event) => {
        if (event.target instanceof HTMLInputElement) {
          const details = event.target.closest("details");
          if (details) details.open = true;
          trackFormEvent("form_validation_error", "native_" + event.target.name);
        }
      }}
      className={`scroll-mt-28 rounded-[32px] border border-[#EFE7D3] bg-white shadow-[0_15px_40px_rgba(11,22,51,0.08)] ${
        compact ? "p-4 md:p-6" : "p-8"
      }`}
    >
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#8A6A26]">
        {eyebrow}
      </p>

      <h3
        className={`font-display font-bold text-[#111827] ${
          compact ? "mb-5 text-2xl md:text-3xl" : "mb-6 text-3xl"
        }`}
      >
        {title}
      </h3>

      <div className={compact ? "grid gap-3 md:grid-cols-2 [&>*:nth-child(n+3)]:md:col-span-2" : "grid gap-5"}>
        <div>
          <label htmlFor={`${fieldId}-name`} className="mb-2 block font-semibold text-[#111827]">
            Name *
          </label>

          <input
            id={`${fieldId}-name`}
            name="name"
            value={form.name}
            onChange={updateField}
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Enter your full name"
            className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-[#111827] outline-none transition focus:border-[#8A6A26] focus:ring-2 focus:ring-[#D6B15C]/25"
          />
        </div>

        <div>
          <label htmlFor={`${fieldId}-phone`} className="mb-2 block font-semibold text-[#111827]">
            Phone *
          </label>

          <input
            id={`${fieldId}-phone`}
            name="phone"
            type="tel"
            value={form.phone}
            onChange={updateField}
            required
            minLength={10}
            maxLength={18}
            inputMode="tel"
            autoComplete="tel"
            placeholder="Enter phone number"
            className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-[#111827] outline-none transition focus:border-[#8A6A26] focus:ring-2 focus:ring-[#D6B15C]/25"
          />
        </div>

        {!compact && (
          <div>
            <label htmlFor={`${fieldId}-interest`} className="mb-2 block font-semibold text-[#111827]">
              Project of interest <span className="text-xs font-normal text-slate-500">(optional)</span>
            </label>
            <select
              id={`${fieldId}-interest`}
              name="projectInterest"
              value={form.projectInterest}
              onChange={(event) => {
                projectChanged.current = true;
                updateField(event);
              }}
              className="w-full rounded-xl border border-[#D1D5DB] bg-white px-4 py-3 text-[#111827] outline-none transition focus:border-[#8A6A26] focus:ring-2 focus:ring-[#D6B15C]/25"
            >
              <option value="">Help me compare projects</option>
              <option value="Supraja IRIS">Supraja IRIS</option>
              <option value="Bridge County">Bridge County</option>
              <option value="Sindhu Sarovar">Sindhu Sarovar</option>
              <option value="Subhash Meadows">Subhash Meadows</option>
            </select>
          </div>
        )}
        {!onSaved && <details className="rounded-xl border border-[#E5DDD0] bg-[#FBFAF6] p-4">
          <summary className="cursor-pointer text-sm font-semibold text-[#243D42]">
            Add an email address or project question (optional)
          </summary>
          <div className="mt-4 grid gap-4">
        <div>
          <label htmlFor={`${fieldId}-email`} className="mb-2 block font-semibold text-[#111827]">
            Email
          </label>

          <input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            maxLength={254}
            autoComplete="email"
            placeholder="Enter email address"
            className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-[#111827] outline-none transition focus:border-[#8A6A26] focus:ring-2 focus:ring-[#D6B15C]/25"
          />
        </div>

        <div>
          <label htmlFor={`${fieldId}-comments`} className="mb-2 block font-semibold text-[#111827]">
            Comments
          </label>

          <textarea
            id={`${fieldId}-comments`}
            name="comments"
            value={form.comments}
            onChange={updateField}
            rows={compact ? 3 : 4}
            maxLength={1000}
            placeholder="Tell us what details you need"
            className="w-full rounded-xl border border-[#D1D5DB] px-4 py-3 text-[#111827] outline-none transition focus:border-[#8A6A26] focus:ring-2 focus:ring-[#D6B15C]/25"
          />
        </div>

          </div>
        </details>}
        <p className="text-xs leading-5 text-slate-600">
          {onSaved ? "Your details and selected requests will be saved for follow-up." : "Only your name and mobile number are required."}
        </p>

        <button
          type="submit"
          disabled={loading}
          data-track-click="false"
          className="rounded-full bg-[#C9A227] px-7 py-4 font-bold text-[#07111F] transition hover:bg-[#07111F] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Submitting..." : intent === "site-visit" ? "Request a Site Visit" : buttonLabel || "Request Project Details"}
        </button>

        {submitted && (
          <div
            className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800"
            role="status"
          >
            <p>Thank you. Your enquiry has been saved in our CRM.</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800">Continue on WhatsApp (optional)</a>
            <p className="mt-2 text-xs">Your enquiry is already saved. WhatsApp is optional and opens a prefilled message.</p>
          </div>
        )}

        {error && (
          <div
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
            role="alert"
          >
            <p>{error}</p>
            <div className="mt-2 flex flex-wrap gap-4">
              <a href="tel:+919052996161" className="underline">Call our team</a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="underline">Continue on WhatsApp</a>
            </div>
          </div>
        )}

        <p className="text-xs leading-relaxed text-[#4B5563]">
          By submitting this form, you agree to be contacted by Sri Supraja
          Infracon regarding project availability, pricing, site visits and
          related real estate enquiries.
        </p>
      </div>
    </form>
  );
}

function getProjectName(pathname: string) {
  if (pathname.includes("supraja-iris")) return "Supraja IRIS";
  if (pathname.includes("bridge-county")) return "Bridge County";
  if (pathname.includes("sindhu-sarovar")) return "Sindhu Sarovar";
  if (pathname.includes("subhash-meadows")) return "Subhash Meadows";
  if (pathname.includes("contact-us")) return "Contact Page";

  return "General Enquiry";
}

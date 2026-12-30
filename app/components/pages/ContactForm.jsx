"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { track } from "@vercel/analytics";

const INTERESTS = ["Book a demo", "Sales enquiry", "ForGrow AI agents", "Custom software", "Support", "Partnerships", "Something else"];
/** ?topic= values used by buttons around the site. */
const TOPICS = { demo: "Book a demo", sales: "Sales enquiry", agents: "ForGrow AI agents", services: "Custom software", support: "Support", partners: "Partnerships" };
const PRODUCTS = {
  "leadforgrow-crm": "LeadForGrow",
  talkforgrow: "TalkForGrow",
  dmforgrow: "DMForGrow",
  peopleforgrow: "PeopleForGrow",
  agents: "ForGrow AI agents",
};

const field =
  "w-full rounded-xl border border-sd-line-strong bg-white px-4 py-3 text-[16px] text-sd-ink placeholder-sd-muted shadow-[0_1px_2px_rgba(11,27,51,0.04)] transition-[border-color,box-shadow] focus:border-sd-blue focus:shadow-[0_0_0_4px_rgba(10,95,190,0.12)] focus:outline-none";

function Field({ label, optional, children }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 flex items-baseline justify-between text-[14px] font-medium text-sd-ink">
        {label}
        {optional && <span className="text-[13px] font-normal text-sd-muted">Optional</span>}
      </span>
      {children}
    </label>
  );
}

/**
 * Contact form. Sends the enquiry to /api/contact (which forwards it to our CRM). If that is not
 * configured or fails, it opens the visitor's email app with the message filled in, so nothing is lost.
 * Buttons elsewhere link here as /contact?topic=demo&product=talkforgrow to preselect the topic.
 */
export default function ContactForm({ email }) {
  const [state, setState] = useState({ name: "", email: "", phone: "", company: "", interest: INTERESTS[0], product: "", message: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto
  const [error, setError] = useState("");
  const set = (k) => (e) => setState((s) => ({ ...s, [k]: e.target.value }));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const topic = TOPICS[q.get("topic")];
    const product = PRODUCTS[q.get("product")];
    if (topic || product) {
      setState((s) => ({
        ...s,
        interest: topic ?? s.interest,
        product: product ?? "",
        message: product && !s.message ? `I'd like to know more about ${product}.` : s.message,
      }));
    }
  }, []);

  const mailto = () => {
    const subject = encodeURIComponent(`Enquiry from ${state.name}${state.company ? ` (${state.company})` : ""}`);
    const body = encodeURIComponent(
      `Name: ${state.name}\nEmail: ${state.email}\nPhone: ${state.phone}\nCompany: ${state.company || "-"}\nInterested in: ${state.interest}${
        state.product ? ` (${state.product})` : ""
      }\n\n${state.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("mailto");
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(state) });
      if (res.ok) {
        track("contact_submitted", { interest: state.interest, product: state.product || "none" });
        setStatus("sent");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data.error) {
        setError(data.error);
        setStatus("idle");
        return;
      }
      mailto();
    } catch {
      mailto();
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="sd-card flex flex-col items-start gap-4 p-8 sm:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#effaf3] text-[#15803d]">
          <CheckCircle2 size={26} aria-hidden="true" />
        </span>
        <h2 className="font-display text-[24px] font-bold tracking-tight text-sd-ink">Thanks, {state.name.split(" ")[0]}. We have your message.</h2>
        <p className="text-[16px] leading-relaxed text-sd-body">
          Someone from our team will reply within one business day, by email or on WhatsApp at {state.phone}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="sd-card relative min-w-0 space-y-5 p-6 sm:p-9" aria-label="Contact form">
      <div>
        <h2 className="font-display text-[22px] font-bold tracking-tight text-sd-ink">Send us a message</h2>
        <p className="mt-1 text-[15px] text-sd-muted">We usually reply within one business day.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name">
          <input required value={state.name} onChange={set("name")} placeholder="Full name" className={field} autoComplete="name" />
        </Field>
        <Field label="Work email">
          <input required type="email" value={state.email} onChange={set("email")} placeholder="you@company.com" className={field} autoComplete="email" />
        </Field>
        <Field label="Phone / WhatsApp">
          <input required type="tel" value={state.phone} onChange={set("phone")} placeholder="+91 98765 43210" className={field} autoComplete="tel" />
        </Field>
        <Field label="Company" optional>
          <input value={state.company} onChange={set("company")} placeholder="Company name" className={field} autoComplete="organization" />
        </Field>
      </div>

      <fieldset className="min-w-0">
        <legend className="mb-2 text-[14px] font-medium text-sd-ink">I&rsquo;m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => {
            const on = state.interest === i;
            return (
              <label
                key={i}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-[14.5px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sd-blue ${
                  on ? "border-sd-navy bg-sd-navy text-white" : "border-sd-line-strong bg-white text-sd-body hover:border-sd-navy"
                }`}
              >
                <input type="radio" name="interest" value={i} checked={on} onChange={set("interest")} className="sr-only" />
                {i}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field label="How can we help?">
        <textarea
          required
          rows={5}
          value={state.message}
          onChange={set("message")}
          placeholder="Tell us a little about your business and what you would like to achieve."
          className={`${field} resize-y`}
        />
      </Field>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={state.website} onChange={set("website")} />
        </label>
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14.5px] text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-[420px] text-[13px] leading-relaxed text-sd-muted">
          We use these details only to reply to you and, if you ask, to arrange a demo. See our{" "}
          <a href="/legal/privacy-policy" className="underline underline-offset-2 hover:text-sd-navy">
            Privacy Policy
          </a>
          .
        </p>
        <button type="submit" disabled={status === "sending"} className="sd-btn sd-btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>

      {status === "mailto" && (
        <div role="status" className="flex items-start gap-3 rounded-xl border border-[#bfe6d0] bg-[#effaf3] p-4 text-[15px] text-[#14532d]">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            Your email app should have opened with your message ready to send. If it did not, write to us at{" "}
            <a href={`mailto:${email}`} className="font-medium underline">
              {email}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}

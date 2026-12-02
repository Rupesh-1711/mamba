"use client";

import { useState } from "react";
import { interests, site } from "@/lib/content";

type Status = "idle" | "sending" | "done" | "error";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try WhatsApp instead.");
      setStatus("done");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "done") {
    return (
      <div className="form-card form-done" role="status">
        <h3>Thank you — request received.</h3>
        <p>We will get back to you shortly to talk through your idea. Prefer a faster reply? Message us on WhatsApp.</p>
        <a className="btn btn-primary" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form id="book-form" className="form-card" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required maxLength={120} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone / WhatsApp</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={40} />
      </div>
      <div className="field">
        <label htmlFor="interest">Interested In</label>
        <select id="interest" name="interest" defaultValue={interests[0]}>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="date">Preferred Date (optional)</label>
        <input id="date" name="date" type="date" />
      </div>
      <div className="field field-wide">
        <label htmlFor="idea">Your Idea</label>
        <textarea id="idea" name="idea" rows={5} maxLength={3000} />
      </div>
      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field-wide form-foot">
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Request Appointment"}
        </button>
        {status === "error" && (
          <p className="form-error" role="alert">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}

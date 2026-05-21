"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import type { ContactConfig } from "@/lib/contact.config";

type Props = Pick<ContactConfig, "form">;

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm({ form }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const data = new FormData(e.currentTarget);
    const payload = {
      name:    String(data.get("name") ?? "").trim(),
      phone:   String(data.get("phone") ?? "").trim(),
      email:   String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let json: { error?: string } = {};
      try {
        json = await res.json();
      } catch {
        /* non-JSON response */
      }

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          typeof json.error === "string"
            ? json.error
            : `Request failed (${res.status}). Please try again.`,
        );
        return;
      }

      formRef.current?.reset();
      setStatus("success");
    } catch (err) {
      setStatus("error");
      const message =
        err instanceof Error ? err.message : "Unknown error";
      setErrorMsg(
        message.includes("fetch") || message === "Failed to fetch"
          ? "Network error. Please check your connection and try again."
          : `Could not send message: ${message}`,
      );
      console.error("Contact form submit failed:", err);
    }
  }, []);

  if (status === "success") {
    return (
      <div className="contact-form-panel contact-form-success-panel">
        <div className="contact-form-success">
          <span className="contact-form-success-icon" aria-hidden="true">
            ✓
          </span>
          <h3 className="contact-form-success-title">Message received!</h3>
          <p className="contact-form-success-text">
            Thanks for reaching out. I&apos;ll get back to you as soon as possible.
          </p>
          <button
            type="button"
            className="contact-submit"
            onClick={() => setStatus("idle")}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-panel">
      <form
        ref={formRef}
        className="contact-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-name">
            Name <span className="contact-required">*</span>
          </label>
          <input
            id="contact-name"
            className="contact-input"
            type="text"
            name="name"
            placeholder="Your name"
            required
            autoComplete="name"
          />
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-phone">
            Phone Number <span className="contact-required">*</span>
          </label>
          <input
            id="contact-phone"
            className="contact-input"
            type="tel"
            name="phone"
            placeholder="e.g. 01511110262"
            required
            autoComplete="tel"
          />
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-email">
            Email <span className="contact-optional">(optional)</span>
          </label>
          <input
            id="contact-email"
            className="contact-input"
            type="email"
            name="email"
            placeholder="you@company.com"
            autoComplete="email"
          />
        </div>

        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-message">
            Message <span className="contact-optional">(optional)</span>
          </label>
          <textarea
            id="contact-message"
            className="contact-textarea"
            name="message"
            placeholder="Tell me about your project, timeline, and goals…"
            rows={5}
          />
        </div>

        {status === "error" && errorMsg && (
          <p className="contact-form-error" role="alert">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className="contact-submit"
          disabled={status === "submitting"}
        >
          <span className="contact-submit-shimmer" aria-hidden="true" />
          {status === "submitting" ? "Sending…" : form.submitLabel}
        </button>
      </form>
    </div>
  );
}

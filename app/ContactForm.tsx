"use client";

import { useState, type FormEvent } from "react";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "d8246bf9-e945-4807-b028-be77490a2955";
const LINKEDIN = "https://www.linkedin.com/in/florin-lucan-a76139373/";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const ready = ACCESS_KEY.length > 0;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry from ${data.name}`,
          from_name: "Florin Lucan portfolio",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="form-note" role="status">
        Thanks, your message is in my inbox. I&apos;ll reply within one working day.
      </p>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Work email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="cf-company">Agency or company</label>
        <input id="cf-company" name="company" autoComplete="organization" />
      </div>
      <div className="field wide">
        <label htmlFor="cf-message">Project, deadline and budget</label>
        <textarea id="cf-message" name="message" rows={5} required />
      </div>
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" />
      <div className="form-actions wide">
        <button className="btn primary" type="submit" disabled={!ready || status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {!ready && (
          <p className="form-note">
            The form isn&apos;t connected yet, so nothing would be sent. Please use{" "}
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>{" "}
            for now.
          </p>
        )}
        {status === "error" && (
          <p className="form-note" role="alert">
            That didn&apos;t go through. Try again, or message me on{" "}
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

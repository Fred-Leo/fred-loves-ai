"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setBusy(true);
    setStatus("");
    try {
      const data = Object.fromEntries(new FormData(form));
      if (data._honey) return;
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({service_id: "service_custom", template_id: "template_8420ty9", user_id: "OcOKw47L416V-F_9H", template_params: {from_name: "Fred Loves AI — " + String(data.name || ""), from_email: data.email, reply_to: data.email, message: "Fred Loves AI website message\nOrganization: " + String(data.organization || "") + "\n\n" + String(data.message || "")}}),
        signal: AbortSignal.timeout(20000)
      });
      if (!response.ok) {
        throw new Error("Your message could not be sent. Your text is still here. Please try again or email Leo below.");
      }
      form.reset();
      setSent(true);
      setStatus("Thanks. Your message was sent to Leo.");
    } catch {
      setStatus("We couldn’t confirm delivery. Your text is still here. Please try again or email Leo below.");
    } finally {
      setBusy(false);
    }
  }

  return <form action="/#contact" method="POST" className="contact-form" aria-label="Contact Leo Helzberg" onSubmit={submit}>
    <input type="hidden" name="_subject" value="Fred Loves AI website message" />
    <input type="hidden" name="_template" value="table" />
    <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
    <div className="form-pair"><label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Full name" /></label><label htmlFor="contact-email">Your email<input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label></div>
    <label htmlFor="contact-organization">Company or organization <span>(optional)</span><input id="contact-organization" name="organization" autoComplete="organization" maxLength={160} placeholder="Where you work or study" /></label>
    <label htmlFor="contact-message">Your message<textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="What would you like to talk about?" aria-describedby="contact-status" /></label>
    <button className="form-submit" type="submit" disabled={busy} aria-describedby="contact-status">{busy ? "Sending message…" : sent ? "Send another message" : "Send message"} <span aria-hidden="true">↗</span></button>
    <p className="form-status" id="contact-status" role="status" aria-live="polite">{status || "Your message goes directly to Leo."}</p>
    <noscript><p>Please email Leo directly below to get in touch.</p></noscript>
    <p className="form-note">Or email Leo: <a href="mailto:leo@fredlovesai.com">leo@fredlovesai.com</a></p>
  </form>;
}

"use client";

import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import type { UiText } from "@/content/ui";

const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID ?? "";
const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID ?? "";
const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY ?? "";
const enabled = Boolean(serviceId && templateId && publicKey);

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ text }: { text: UiText["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");

  if (!enabled) return <p className="muted">{text.unavailable}</p>;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: String(data.get("name")),
          email: String(data.get("email")),
          message: String(data.get("message")),
        },
        { publicKey }
      );
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">
        <span>{text.name}</span>
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label className="field">
        <span>{text.emailField}</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className="field">
        <span>{text.message}</span>
        <textarea name="message" required maxLength={4000} rows={6} />
      </label>
      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? text.sending : text.send}
      </button>
      <p className={status === "error" ? "form-status error" : "form-status"} role="status">
        {status === "success" && text.success}
        {status === "error" && text.error}
      </p>
    </form>
  );
}

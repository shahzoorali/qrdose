"use client";

import { useEffect, useState } from "react";

const SUPPORT_EMAIL = "support@qrdose.com";

export function ContactForm() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${fields.get("topic")}: ${String(fields.get("subject")).trim()}`);
    const body = encodeURIComponent(String(fields.get("message")).trim());
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form id="support-form" hidden={!ready} onSubmit={onSubmit}>
      <label>
        Topic
        <select name="topic">
          <option>Card or QR code</option>
          <option>Check-in messages</option>
          <option>Account or billing</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Subject
        <input name="subject" required maxLength={120} />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required maxLength={1000} />
      </label>
      <button type="submit">Open email draft</button>
    </form>
  );
}

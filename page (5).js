"use client";

import { useState } from "react";

export default function SendMessageForm({ publicId, action }) {
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | error string
  const [sent, setSent] = useState(false);

  async function handleSubmit(formData) {
    setStatus("sending");
    const result = await action(formData);
    if (result?.error) {
      setStatus(result.error);
    } else {
      setSent(true);
      setStatus(null);
    }
  }

  if (sent) {
    return (
      <div className="notice success">
        Message sent. The owner has been notified by email.
      </div>
    );
  }

  return (
    <form action={handleSubmit}>
      <input type="hidden" name="public_id" value={publicId} />

      <div className="field">
        <label htmlFor="message">Your message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="I found your bag at the airport baggage claim..."
        />
      </div>

      <div className="field">
        <label htmlFor="sender_contact">A way to reach you back (optional)</label>
        <input
          id="sender_contact"
          name="sender_contact"
          placeholder="Phone or email"
        />
      </div>

      {status && typeof status === "string" && (
        <div className="notice error" style={{ marginBottom: 16 }}>
          {status}
        </div>
      )}

      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

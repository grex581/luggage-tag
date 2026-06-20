"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <main className="container">
      <p className="eyebrow">Log in</p>
      <h1 style={{ fontSize: '1.7rem', marginTop: 8, marginBottom: 16 }}>
        Manage your tags
      </h1>

      {status === "sent" ? (
        <div className="notice success">
          Check your email — we sent you a one-click login link.
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          {status === "error" && (
            <div className="notice error" style={{ marginBottom: 16 }}>
              Something went wrong. Try again.
            </div>
          )}
          <button type="submit" className="btn">
            Send me a login link
          </button>
        </form>
      )}
    </main>
  );
}

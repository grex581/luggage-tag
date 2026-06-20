"use client";

import { useState } from "react";

export default function SettingsForm({ tag, currentEmail, action }) {
  const [saved, setSaved] = useState(false);

  async function handleSubmit(formData) {
    await action(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <form action={handleSubmit}>
      <input type="hidden" name="tag_id" value={tag.public_id} />
      <p className="stub-id" style={{ marginBottom: 12 }}>
        TAG {tag.public_id.slice(0, 8).toUpperCase()}
      </p>

      <div className="field">
        <label>Nickname (shown publicly — don't use your real name)</label>
        <input
          name="nickname"
          defaultValue={tag.nickname || ""}
          placeholder="e.g. Blue suitcase"
        />
      </div>

      <div className="field">
        <label>Notify this email when someone messages you</label>
        <input
          name="notify_email"
          type="email"
          defaultValue={currentEmail}
        />
      </div>

      <button type="submit" className="btn btn-secondary">
        {saved ? "Saved ✓" : "Save"}
      </button>

      <a
        href={`/t/${tag.public_id}`}
        target="_blank"
        style={{
          display: "block",
          marginTop: 10,
          fontSize: "0.85rem",
          color: "#9a9082",
          textDecoration: "underline",
        }}
      >
        View public page
      </a>
    </form>
  );
}

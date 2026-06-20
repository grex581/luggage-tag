import { createClient } from "@/lib/supabase-server";
import { createAdminClient } from "@/lib/supabase-admin";
import { headers } from "next/headers";
import crypto from "crypto";
import SendMessageForm from "./SendMessageForm";

async function sendMessage(formData) {
  "use server";

  const publicId = formData.get("public_id");
  const message = (formData.get("message") || "").toString().trim();
  const senderContact = (formData.get("sender_contact") || "").toString().trim();

  if (!message) {
    return { error: "Please write a message before sending." };
  }
  if (message.length > 1000) {
    return { error: "Message is too long." };
  }

  const supabase = createClient();

  // Look up the tag's internal id from its public id.
  const { data: tag } = await supabase
    .from("tags")
    .select("id, owner_id")
    .eq("public_id", publicId)
    .single();

  if (!tag || !tag.owner_id) {
    return { error: "This tag isn't set up yet." };
  }

  // Basic abuse guard: hash the visitor's IP, don't store it raw.
  const ip = headers().get("x-forwarded-for") || "unknown";
  const ipHash = crypto.createHash("sha256").update(ip).digest("hex");

  const admin = createAdminClient();

  // Rate limit: max 5 messages per tag per hour from the same IP.
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await admin
    .from("messages")
    .select("id", { count: "exact", head: true })
    .eq("tag_id", tag.id)
    .eq("ip_hash", ipHash)
    .gte("created_at", oneHourAgo);

  if (count >= 5) {
    return { error: "Too many messages sent recently. Please try again later." };
  }

  const { error: insertError } = await admin.from("messages").insert({
    tag_id: tag.id,
    message,
    sender_contact: senderContact || null,
    ip_hash: ipHash,
  });

  if (insertError) {
    return { error: "Something went wrong. Please try again." };
  }

  // Look up owner's notification email and send it (Resend).
  const { data: settings } = await admin
    .from("owner_settings")
    .select("notify_email, notify_enabled")
    .eq("owner_id", tag.owner_id)
    .single();

  if (settings?.notify_enabled && settings?.notify_email && process.env.RESEND_API_KEY) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM_EMAIL || "found@yourdomain.com",
        to: settings.notify_email,
        subject: "Someone found your tag",
        text: `A message was left for you:\n\n"${message}"\n\n${
          senderContact ? `They left a way to reach back: ${senderContact}` : "They did not leave contact info."
        }\n\nLog in to view all messages: ${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,
      }),
    }).catch(() => {});
  }

  return { success: true };
}

export default async function ScanPage({ params }) {
  const supabase = createClient();

  // Only ever select public-safe columns. owner_id existing or not
  // tells us claimed/unclaimed — we never expose who the owner is.
  const { data: tag } = await supabase
    .from("tags")
    .select("public_id, nickname, owner_id")
    .eq("public_id", params.id)
    .single();

  if (!tag) {
    return (
      <main className="container">
        <div className="notice error">
          This tag code doesn't exist. Double check the link or QR code.
        </div>
      </main>
    );
  }

  const isClaimed = !!tag.owner_id;

  return (
    <main className="container">
      <p className="eyebrow">You found a tag</p>

      <div className="tag-stub" style={{ marginTop: 16 }}>
        <span className={`status-pill ${isClaimed ? "" : "unclaimed"}`}>
          {isClaimed ? "● Active" : "○ Not yet set up"}
        </span>
        <h2 style={{ fontSize: '1.4rem', marginTop: 12 }}>
          {tag.nickname || "Traveler's bag"}
        </h2>
        <p className="stub-id">TAG {tag.public_id.slice(0, 8).toUpperCase()}</p>
      </div>

      {!isClaimed ? (
        <>
          <div className="notice" style={{ marginBottom: 16 }}>
            This tag hasn't been activated yet. If you found this bag,
            there's no owner to notify right now — please look for another
            way to identify the owner.
          </div>
          <a href={`/claim/${tag.public_id}`} className="btn btn-secondary">
            This is my tag — set it up
          </a>
        </>
      ) : (
        <>
          <p style={{ marginBottom: 8 }}>
            Leave a message for the owner. They'll get notified by email —
            your message is not visible to anyone but them.
          </p>
          <SendMessageForm publicId={tag.public_id} action={sendMessage} />
        </>
      )}

      <p style={{ marginTop: 32, fontSize: '0.8rem', color: '#9a9082' }}>
        This page never shows the owner's name, email, or phone number.
      </p>
    </main>
  );
}

import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

async function claimTag(formData) {
  "use server";
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not logged in." };

  const publicId = formData.get("public_id");

  const { data: tag } = await supabase
    .from("tags")
    .select("owner_id")
    .eq("public_id", publicId)
    .single();

  if (!tag) return { error: "Tag not found." };
  if (tag.owner_id) return { error: "This tag is already claimed." };

  const { error } = await supabase
    .from("tags")
    .update({ owner_id: user.id, claimed_at: new Date().toISOString() })
    .eq("public_id", publicId)
    .is("owner_id", null); // double-checked at the DB level too

  if (error) return { error: "Could not claim this tag. It may already be claimed." };

  redirect("/dashboard");
}

export default async function ClaimPage({ params }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: tag } = await supabase
    .from("tags")
    .select("public_id, owner_id")
    .eq("public_id", params.id)
    .single();

  if (!tag) {
    return (
      <main className="container">
        <div className="notice error">Tag not found.</div>
      </main>
    );
  }

  if (tag.owner_id) {
    return (
      <main className="container">
        <div className="notice">This tag has already been claimed.</div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="container">
        <p className="eyebrow">Set up your tag</p>
        <h1 style={{ fontSize: '1.6rem', marginTop: 8, marginBottom: 16 }}>
          Log in to claim this tag
        </h1>
        <p style={{ marginBottom: 20 }}>
          You'll need an account first — it only takes an email address.
        </p>
        <a href={`/login?next=/claim/${tag.public_id}`} className="btn">
          Log in
        </a>
      </main>
    );
  }

  return (
    <main className="container">
      <p className="eyebrow">Set up your tag</p>
      <h1 style={{ fontSize: '1.6rem', marginTop: 8, marginBottom: 16 }}>
        Claim this tag
      </h1>
      <p style={{ marginBottom: 20 }}>
        This will link the tag to your account ({user.email}). Anyone who
        scans it can then send you a message — without ever seeing your
        details.
      </p>
      <form action={claimTag}>
        <input type="hidden" name="public_id" value={tag.public_id} />
        <button type="submit" className="btn">
          Claim this tag
        </button>
      </form>
    </main>
  );
}

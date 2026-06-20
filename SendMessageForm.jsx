export default function Home() {
  return (
    <main className="container">
      <p className="eyebrow">Found</p>
      <h1 style={{ fontSize: '2rem', marginTop: 8, marginBottom: 12 }}>
        Lost luggage, reunited.
      </h1>
      <p>
        This site exists so that someone who finds your bag can reach you —
        without ever seeing your name, phone number, or email.
      </p>
      <p style={{ marginTop: 24 }}>
        Got a tag? Tap it with your phone, or scan the QR code engraved on it.
      </p>
      <a href="/login" className="btn" style={{ marginTop: 24 }}>
        I own a tag — log in
      </a>
    </main>
  );
}

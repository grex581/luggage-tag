@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

:root {
  --ink: #1c1b19;
  --paper: #faf7f2;
  --paper-dim: #f0eadc;
  --cognac: #8b5e3c;
  --cognac-dark: #6b4528;
  --brass: #c9a227;
  --line: #ddd3c4;
  --danger: #a3322a;

  --font-display: 'Fraunces', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  font-family: inherit;
  font-size: 1rem;
}

:focus-visible {
  outline: 2px solid var(--brass);
  outline-offset: 2px;
}

.container {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cognac);
}

h1, h2 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.1;
  margin: 0;
}

p {
  line-height: 1.5;
  color: #4a4540;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 14px 20px;
  background: var(--ink);
  color: var(--paper);
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.08s ease, opacity 0.15s ease;
}

.btn:hover {
  opacity: 0.88;
}

.btn:active {
  transform: scale(0.98);
}

.btn-secondary {
  background: transparent;
  color: var(--ink);
  border: 1.5px solid var(--line);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.field label {
  font-size: 0.85rem;
  font-weight: 500;
  color: #6b6358;
}

.field input,
.field textarea {
  padding: 12px 14px;
  border: 1.5px solid var(--line);
  border-radius: 8px;
  background: white;
  color: var(--ink);
}

.field input:focus,
.field textarea:focus {
  border-color: var(--cognac);
}

/* ---- Signature element: the tag-stub card on the public scan page ---- */
.tag-stub {
  position: relative;
  background: linear-gradient(135deg, #ffffff, var(--paper));
  border: 1.5px solid var(--line);
  border-radius: 16px;
  padding: 28px 24px;
  margin-bottom: 28px;
  box-shadow: 0 1px 2px rgba(28, 27, 25, 0.04);
}

.tag-stub::before {
  content: '';
  position: absolute;
  top: -8px;
  right: 24px;
  width: 16px;
  height: 16px;
  background: var(--paper);
  border: 1.5px solid var(--line);
  border-radius: 50%;
}

.tag-stub .stub-id {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #9a9082;
  letter-spacing: 0.04em;
  margin-top: 4px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  background: #ecf3ea;
  color: #3a6b2f;
}

.status-pill.unclaimed {
  background: #f5ebe0;
  color: var(--cognac-dark);
}

.notice {
  font-size: 0.85rem;
  padding: 12px 14px;
  border-radius: 8px;
  background: #f5ebe0;
  border: 1px solid #e8d9c4;
  color: var(--cognac-dark);
}

.notice.error {
  background: #f7e9e7;
  border-color: #e8c9c4;
  color: var(--danger);
}

.notice.success {
  background: #ecf3ea;
  border-color: #d3e3cd;
  color: #3a6b2f;
}

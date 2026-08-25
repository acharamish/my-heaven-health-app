import { useEffect, useRef, useState } from "react";

const STARTERS = [
  "I have a persistent headache. Which department?",
  "My child has a fever — what should I do?",
  "Chest tightness after exercise. Who should I see?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello — I’m the Haven Health assistant. Tell me your symptoms and I’ll suggest a department. This is not a substitute for professional medical advice.",
    },
  ]);
  const scroller = useRef(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  async function send(text) {
    const trimmed = text.trim();
    if (!trimmed || busy) return;

    const next = [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: `I couldn’t reach the assistant (${err.message}). Check that GROQ_API_KEY is set in .env and the dev server is running.`,
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat">
      {open && (
        <section className="chat-panel" aria-label="AI health assistant">
          <header className="chat-head">
            <div>
              <strong>AI Health Assistant</strong>
              <p>This is not a substitute for professional medical advice.</p>
            </div>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>
          <div className="chat-log" ref={scroller}>
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.role}`}>
                {m.content}
              </div>
            ))}
            {busy && <div className="bubble assistant typing">Thinking…</div>}
          </div>
          <div className="chat-starters">
            {STARTERS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe symptoms…"
              aria-label="Message"
            />
            <button type="submit" className="btn btn-sm" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        className="chat-fab"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? "Close chat" : "Ask the assistant"}
      </button>
    </div>
  );
}

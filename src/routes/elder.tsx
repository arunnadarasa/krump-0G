import { createFileRoute } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { runElderTurn } from "@/server/elder";

export const Route = createFileRoute("/elder")({
  component: ElderPage,
  head: () => ({
    meta: [
      { title: "Krump Elder | KrumpFam" },
      {
        name: "description",
        content: "RAG-grounded Krump Elder chat."
      }
    ]
  })
});

function ElderPage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    try {
      const prompt = input;
      setMessages((m) => [...m, `You: ${prompt}`]);
      setInput("");
      const result = await runElderTurn({ data: { message: prompt } });
      setMessages((m) => [...m, `Elder: ${result.reply}`]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl text-accent">Krump Elder</h1>
      <div className="max-h-[55vh] space-y-2 overflow-auto rounded-md border border-border p-3">
        {messages.length === 0 && (
          <p className="text-sm text-foreground/70">
            Ask about reason, character, and lineage.
          </p>
        )}
        {messages.map((msg) => (
          <p key={msg}>{msg}</p>
        ))}
      </div>
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          className="w-full rounded-md border border-border bg-muted px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak your reason."
        />
        <button
          disabled={loading}
          className="rounded-md bg-primary px-4 py-2 font-semibold text-white disabled:opacity-60"
        >
          Send
        </button>
      </form>
    </div>
  );
}

import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FormEvent, useState } from "react";
import { mintSoul } from "@/lib/krump/store";

const archetypes = [
  "Bad Guy",
  "Machine",
  "Style Ripper",
  "Hype Beast",
  "Storyteller"
];

export const Route = createFileRoute("/mint")({
  component: MintPage,
  head: () => ({
    meta: [
      { title: "Mint Soul | KrumpFam" },
      { name: "description", content: "Mint a new Krump Soul INFT." }
    ]
  })
});

function MintPage() {
  const navigate = useNavigate();
  const [characterName, setCharacterName] = useState("");
  const [fam, setFam] = useState("");
  const [archetype, setArchetype] = useState(archetypes[0]);
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState(false);

  async function onMint(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const soul = await mintSoul({
        owner: "0xlocaltester",
        characterName,
        fam,
        archetype,
        parentTokenId: 0,
        soulSheet: JSON.stringify({ characterName, fam, archetype, reason })
      });
      await navigate({ to: "/soul/$tokenId", params: { tokenId: String(soul.tokenId) } });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="space-y-4" onSubmit={onMint}>
      <h1 className="font-display text-4xl text-accent">Mint Soul</h1>
      <input
        className="w-full rounded-md border border-border bg-muted px-3 py-2"
        placeholder="Character name"
        value={characterName}
        onChange={(e) => setCharacterName(e.target.value)}
        required
      />
      <input
        className="w-full rounded-md border border-border bg-muted px-3 py-2"
        placeholder="Fam"
        value={fam}
        onChange={(e) => setFam(e.target.value)}
        required
      />
      <select
        className="w-full rounded-md border border-border bg-muted px-3 py-2"
        value={archetype}
        onChange={(e) => setArchetype(e.target.value)}
      >
        {archetypes.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </select>
      <textarea
        className="w-full rounded-md border border-border bg-muted px-3 py-2"
        placeholder="Your reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />
      <button
        className="rounded-md bg-primary px-4 py-2 font-semibold text-white disabled:opacity-60"
        disabled={pending}
      >
        {pending ? "Minting..." : "Mint Soul"}
      </button>
    </form>
  );
}

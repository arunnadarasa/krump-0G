import { createFileRoute, Link } from "@tanstack/react-router";
import { cosignSoul, getSoul } from "@/lib/krump/store";
import { useState } from "react";

export const Route = createFileRoute("/soul/$tokenId")({
  component: SoulPage,
  head: () => ({
    meta: [
      { title: "Soul | KrumpFam" },
      { name: "description", content: "Public Soul page and lineage status." }
    ]
  })
});

function SoulPage() {
  const { tokenId } = Route.useParams();
  const soul = getSoul(Number(tokenId));
  const [pending, setPending] = useState(false);

  if (!soul) return <div>Soul not found.</div>;

  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl text-accent">
        {soul.characterName} - Soul #{soul.tokenId}
      </h1>
      <p>Fam: {soul.fam}</p>
      <p>Archetype: {soul.archetype}</p>
      <p>Verified: {soul.verified ? "Yes" : "No"}</p>
      <p>Metadata Hash: {soul.metadataHash}</p>
      <p>Clip CID: {soul.clipCID}</p>
      <p>Soul Sheet CID: {soul.soulSheetCID}</p>
      {soul.parentTokenId > 0 && (
        <p>
          Parent:{" "}
          <Link to="/soul/$tokenId" params={{ tokenId: String(soul.parentTokenId) }}>
            #{soul.parentTokenId}
          </Link>
        </p>
      )}
      {!soul.verified && (
        <button
          disabled={pending}
          className="rounded-md bg-primary px-4 py-2 font-semibold text-white"
          onClick={async () => {
            setPending(true);
            try {
              await cosignSoul(soul.tokenId);
              window.location.reload();
            } finally {
              setPending(false);
            }
          }}
        >
          Cosign as Big Homie
        </button>
      )}
    </div>
  );
}

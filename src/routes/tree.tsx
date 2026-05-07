import { createFileRoute, Link } from "@tanstack/react-router";
import { getAllSouls, type Soul } from "@/lib/krump/store";

export const Route = createFileRoute("/tree")({
  component: TreePage,
  head: () => ({
    meta: [
      { title: "Fam Tree | KrumpFam" },
      { name: "description", content: "Recursive lineage tree for Krump Souls." }
    ]
  })
});

function Node({ soul, souls }: { soul: Soul; souls: Soul[] }) {
  const children = souls.filter((s) => s.parentTokenId === soul.tokenId);
  return (
    <div className="ml-4 border-l border-border pl-4">
      <p>
        <Link to="/soul/$tokenId" params={{ tokenId: String(soul.tokenId) }}>
          {soul.characterName} #{soul.tokenId}
        </Link>{" "}
        - {soul.fam}
      </p>
      <div className="space-y-2">
        {children.map((child) => (
          <Node key={child.tokenId} soul={child} souls={souls} />
        ))}
      </div>
    </div>
  );
}

function TreePage() {
  const souls = getAllSouls();
  const roots = souls.filter((s) => s.parentTokenId === 0);
  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl text-accent">Fam Tree</h1>
      {roots.map((root) => (
        <Node key={root.tokenId} soul={root} souls={souls} />
      ))}
    </div>
  );
}

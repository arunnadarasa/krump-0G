import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "KrumpFam | Lineage Ledger" },
      {
        name: "description",
        content: "KrumpFam tracks Souls, Fams, and lineage on 0G."
      }
    ]
  })
});

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h1 className="font-display text-5xl text-accent">
          KRUMP IS A LANGUAGE. THIS IS ITS LEDGER.
        </h1>
        <p className="max-w-3xl text-foreground/85">
          Mint Soul INFTs, map Fam lineage, and shape character with a Krump
          Elder grounded in real culture context.
        </p>
        <Link
          className="inline-flex rounded-md bg-primary px-4 py-2 font-semibold text-white"
          to="/mint"
        >
          Start Minting
        </Link>
      </section>
    </div>
  );
}

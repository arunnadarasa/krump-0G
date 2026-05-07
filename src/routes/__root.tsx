import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Toaster } from "sonner";
import "@/styles.css";

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body className="grain">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="font-display text-2xl text-accent">
            KRUMPFAM
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link to="/mint">Mint</Link>
            <Link to="/tree">Tree</Link>
            <Link to="/elder">Elder</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-6xl border-t border-border px-4 py-6 text-sm text-foreground/70">
        Built on 0G - testnet only.
      </footer>
    </div>
  );
}

export const Route = createRootRoute({
  shellComponent: RootDocument,
  component: RootComponent,
  notFoundComponent: () => <div>Not found.</div>
});

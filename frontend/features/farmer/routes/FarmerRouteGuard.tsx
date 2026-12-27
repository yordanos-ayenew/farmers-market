"use client";

import type { ReactNode } from "react";
import type { FarmerSessionSource } from "./farmerSession";
import { createDefaultFarmerSessionSource } from "./farmerSession";

interface FarmerRouteGuardProps {
  children: ReactNode;
  sessionSource?: FarmerSessionSource;
}

export function FarmerRouteGuard({ children, sessionSource = createDefaultFarmerSessionSource() }: FarmerRouteGuardProps) {
  const session = sessionSource.getSession();

  if (session.state === "loading") {
    return (
      <main className="grid min-h-dvh place-items-center bg-[var(--farmer-canvas)] px-6 text-[var(--farmer-text)]">
        <p role="status">Loading farmer workspace…</p>
      </main>
    );
  }

  if (session.state !== "authenticated" || session.user?.role !== "Farmer") {
    return (
      <main className="grid min-h-dvh place-items-center bg-[var(--farmer-canvas)] px-6 text-center text-[var(--farmer-text)]">
        <section className="max-w-md rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--farmer-green-700)]">Farmer workspace</p>
          <h1 className="mt-3 text-2xl font-semibold">Access unavailable</h1>
          <p className="mt-2 text-[var(--farmer-muted)]">A Farmer session is required to open this workspace.</p>
        </section>
      </main>
    );
  }

  return <>{children}</>;
}

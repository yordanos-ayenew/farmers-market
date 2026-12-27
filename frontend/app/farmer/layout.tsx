"use client";

import type { ReactNode } from "react";
import { FarmerLayout } from "../../features/farmer/layouts/FarmerLayout";
import { FarmerRouteGuard } from "../../features/farmer/routes/FarmerRouteGuard";
import { createDefaultFarmerSessionSource } from "../../features/farmer/routes/farmerSession";

export default function FarmerRouteLayout({ children }: { children: ReactNode }) {
  const sessionSource = createDefaultFarmerSessionSource();
  const session = sessionSource.getSession();

  return (
    <FarmerRouteGuard sessionSource={sessionSource}>
      {session.user ? <FarmerLayout profile={session.user}>{children}</FarmerLayout> : children}
    </FarmerRouteGuard>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import type { FarmerProfile } from "../types/domain";
import { FarmerIcon, type FarmerIconName } from "../components/navigation/FarmerIcon";

interface FarmerLayoutProps {
  children: ReactNode;
  profile: FarmerProfile;
}

interface NavigationItem {
  href: string;
  label: string;
  icon: FarmerIconName;
}

const navigationItems: readonly NavigationItem[] = [
  { href: "/farmer", label: "Dashboard", icon: "grid" },
  { href: "/farmer/products", label: "Products", icon: "box" },
  { href: "/farmer/orders", label: "Orders", icon: "clipboard" },
];

function isActivePath(pathname: string, href: string): boolean {
  return href === "/farmer" ? pathname === href : pathname.startsWith(href);
}

function getBreadcrumb(pathname: string): string {
  if (pathname.startsWith("/farmer/products")) return "Products";
  if (pathname.startsWith("/farmer/orders")) return "Orders";
  return "Dashboard";
}

/* ─── Leaf components that read usePathname() ────────────────────────────────
 * Each is small and wrapped in <Suspense fallback={null}> at the call site so
 * the surrounding static shell (sidebar links, topbar chrome) prerenders fully.
 * The active indicator / breadcrumb text streams in after hydration.
 * See: Next.js 16 docs › blocking-prerender-client-hook › "Push the hook read
 * down to the leaf" pattern.
 * ─────────────────────────────────────────────────────────────────────────── */

/** Renders the active-state highlight on a single nav link. */
function NavItemActiveIndicator({ href }: { href: string }) {
  const pathname = usePathname();
  const active = isActivePath(pathname, href);
  // Returns a data attribute the parent Link reads via has-data-[active]:*
  // We instead return the className fragment so the parent can apply it.
  // Because we can't conditionally change the parent Link's className from
  // inside a child, we render an absolutely-positioned overlay instead.
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[10px] bg-[var(--farmer-green-700)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    />
  );
}

/** Renders the aria-current attribute carrier — a visually-hidden span. */
function NavItemAriaCurrent({ href }: { href: string }) {
  const pathname = usePathname();
  const active = isActivePath(pathname, href);
  if (!active) return null;
  return <span className="sr-only" aria-current="page" />;
}

/** Renders only the current breadcrumb segment text. */
function BreadcrumbSegment() {
  const pathname = usePathname();
  return <span className="font-semibold text-[var(--farmer-text)]">{getBreadcrumb(pathname)}</span>;
}

/* ─── Sidebar ─────────────────────────────────────────────────────────────── */

function Sidebar({ profile, onNavigate }: { profile: FarmerProfile; onNavigate?: () => void }) {
  return (
    <aside className="flex h-full w-[var(--farmer-sidebar-width)] flex-col bg-[var(--farmer-green-950)] px-5 py-7 text-white">
      {/* Brand */}
      <div className="flex items-center gap-3 px-2">
        <span className="grid size-14 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-800)] shadow-sm">
          <FarmerIcon className="size-7" name="sprout" />
        </span>
        <div>
          <p className="text-[1.35rem] font-semibold leading-none tracking-tight">Farmers Market</p>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-white/65">FARMER WORKSPACE</p>
        </div>
      </div>

      {/* Navigation */}
      <nav aria-label="Farmer navigation" className="mt-14 space-y-2">
        {navigationItems.map((item) => (
          /*
           * The Link itself is static (href + label prerender fine).
           * Active styling is applied via the NavItemActiveIndicator leaf,
           * each wrapped in its own <Suspense fallback={null}> so the link
           * shell prerenders and the highlight streams in after hydration.
           */
          <Link
            className="relative flex min-h-12 items-center gap-3 rounded-[10px] px-4 text-[15px] font-semibold text-white/72 transition-all duration-150 hover:bg-white/8 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            {/* Active background overlay — streams in after hydration */}
            <Suspense fallback={null}>
              <NavItemActiveIndicator href={item.href} />
            </Suspense>
            {/* Icon and label are always visible in the static shell */}
            <FarmerIcon className="relative size-[22px]" name={item.icon} />
            <span className="relative">{item.label}</span>
            {/* aria-current carrier */}
            <Suspense fallback={null}>
              <NavItemAriaCurrent href={item.href} />
            </Suspense>
          </Link>
        ))}
      </nav>

      {/* Identity footer */}
      <div className="mt-auto border-t border-white/15 pt-5">
        <div className="flex items-center gap-3 px-2">
          <span className="grid size-11 place-items-center rounded-xl bg-[var(--farmer-green-800)] text-white/90 ring-1 ring-white/10">
            <FarmerIcon className="size-5" name="sprout" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold">
              {profile.farmName ?? "Your farm"}
            </p>
            <p className="truncate text-sm text-white/60">
              {profile.location ?? "Location not set"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ─── Layout shell ────────────────────────────────────────────────────────── */

export function FarmerLayout({ children, profile }: FarmerLayoutProps) {
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNavigationOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="farmer-shell min-h-dvh bg-[var(--farmer-canvas)] text-[var(--farmer-text)] lg:flex">
      {/* Desktop sidebar — static shell, active highlights stream in */}
      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block">
        <Sidebar profile={profile} />
      </div>

      {/* Mobile drawer */}
      {mobileNavigationOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            className="absolute inset-0 bg-black/35 backdrop-blur-[1px]"
            onClick={() => setMobileNavigationOpen(false)}
            type="button"
          />
          <div className="relative h-full w-[min(var(--farmer-sidebar-width),88vw)] shadow-2xl">
            <Sidebar onNavigate={() => setMobileNavigationOpen(false)} profile={profile} />
            <button
              aria-label="Close navigation"
              className="absolute right-4 top-4 grid size-11 place-items-center rounded-[var(--farmer-radius-control)] text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => setMobileNavigationOpen(false)}
              type="button"
            >
              <FarmerIcon className="size-6" name="close" />
            </button>
          </div>
        </div>
      ) : null}

      {/* Main content area */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex min-h-[var(--farmer-topbar-height)] items-center justify-between border-b border-[var(--farmer-border)]/80 bg-[var(--farmer-surface)]/95 px-5 py-4 backdrop-blur sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation"
              className="grid size-11 place-items-center rounded-[var(--farmer-radius-control)] text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)] lg:hidden"
              onClick={() => setMobileNavigationOpen(true)}
              type="button"
            >
              <FarmerIcon className="size-6" name="menu" />
            </button>

            {/*
             * Breadcrumb: static "Workspace ›" prefix prerenders; only the
             * current-segment text needs usePathname() and streams in.
             */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm sm:text-[15px]">
              <span className="text-[var(--farmer-muted)]">Workspace</span>
              <FarmerIcon className="size-4 text-[var(--farmer-muted)]" name="chevron" />
              {/*
               * Fallback shows "—" (an em-dash) so the breadcrumb bar has the
               * right height while the segment name streams in. This avoids a
               * layout shift compared to an empty string fallback.
               */}
              <Suspense fallback={<span className="font-semibold text-[var(--farmer-muted)]">—</span>}>
                <BreadcrumbSegment />
              </Suspense>
            </nav>
          </div>

          {profile.location ? (
            <p className="hidden items-center gap-2 text-[15px] font-medium text-[var(--farmer-green-800)] sm:flex">
              <FarmerIcon className="size-5" name="location" />
              {profile.location}
            </p>
          ) : (
            <p className="hidden items-center gap-2 text-sm text-[var(--farmer-muted)] sm:flex">
              <FarmerIcon className="size-5" name="location" />
              Location not set
            </p>
          )}
        </header>

        <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto w-full max-w-[1120px]">{children}</div>
        </main>
      </div>
    </div>
  );
}

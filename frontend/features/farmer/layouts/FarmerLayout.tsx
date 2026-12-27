"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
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

function Sidebar({ pathname, profile, onNavigate }: { pathname: string; profile: FarmerProfile; onNavigate?: () => void }) {
  return (
    <aside className="flex h-full w-[var(--farmer-sidebar-width)] flex-col bg-[var(--farmer-green-950)] px-5 py-7 text-white">
      <div className="flex items-center gap-3 px-3">
        <span className="grid size-14 place-items-center rounded-2xl bg-[var(--farmer-sage-100)] text-[var(--farmer-green-800)]"><FarmerIcon className="size-7" name="sprout" /></span>
        <div>
          <p className="text-xl font-semibold tracking-tight">Farmers Market</p>
          <p className="text-xs font-semibold text-white/70">FARMER WORKSPACE</p>
        </div>
      </div>

      <nav aria-label="Farmer navigation" className="mt-12 space-y-2">
        {navigationItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <Link aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center gap-3 rounded-[var(--farmer-radius-control)] px-4 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${active ? "bg-[var(--farmer-green-700)] text-white" : "text-white/75 hover:bg-white/10 hover:text-white"}`} href={item.href} key={item.href} onClick={onNavigate}>
              <FarmerIcon className="size-6" name={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/20 pt-5">
        <div className="flex items-center gap-3 px-3">
          <span className="grid size-12 place-items-center rounded-xl bg-[var(--farmer-green-800)]"><FarmerIcon className="size-6" name="sprout" /></span>
          <div className="min-w-0">
            {profile.farmName ? <p className="truncate font-semibold">{profile.farmName}</p> : null}
            {profile.location ? <p className="truncate text-sm text-white/65">{profile.location}</p> : null}
          </div>
        </div>
      </div>
    </aside>
  );
}

export function FarmerLayout({ children, profile }: FarmerLayoutProps) {
  const pathname = usePathname();
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const currentPage = getBreadcrumb(pathname);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileNavigationOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--farmer-canvas)] text-[var(--farmer-text)] lg:flex">
      <div className="sticky top-0 hidden h-dvh shrink-0 lg:block"><Sidebar pathname={pathname} profile={profile} /></div>
      {mobileNavigationOpen ? <div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close navigation" className="absolute inset-0 bg-black/40" onClick={() => setMobileNavigationOpen(false)} type="button" /><div className="relative h-full w-[min(var(--farmer-sidebar-width),88vw)] shadow-2xl"><Sidebar onNavigate={() => setMobileNavigationOpen(false)} pathname={pathname} profile={profile} /><button aria-label="Close navigation" className="absolute right-4 top-4 grid size-11 place-items-center rounded-[var(--farmer-radius-control)] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" onClick={() => setMobileNavigationOpen(false)} type="button"><FarmerIcon className="size-6" name="close" /></button></div></div> : null}

      <div className="min-w-0 flex-1">
        <header className="flex min-h-[var(--farmer-topbar-height)] items-center justify-between bg-[var(--farmer-surface)] px-5 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button aria-label="Open navigation" className="grid size-11 place-items-center rounded-[var(--farmer-radius-control)] text-[var(--farmer-green-800)] hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)] lg:hidden" onClick={() => setMobileNavigationOpen(true)} type="button"><FarmerIcon className="size-6" name="menu" /></button>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm sm:text-base">
              <span className="text-[var(--farmer-muted)]">Workspace</span>
              <FarmerIcon className="size-4 text-[var(--farmer-muted)]" name="chevron" />
              <span className="font-semibold">{currentPage}</span>
            </nav>
          </div>
          {profile.location ? <p className="hidden items-center gap-2 font-medium text-[var(--farmer-green-800)] sm:flex"><FarmerIcon className="size-5" name="location" />{profile.location}</p> : null}
        </header>
        <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10"><div className="mx-auto w-full max-w-[1120px]">{children}</div></main>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ProductStatusBadge } from "./ProductStatusBadge";

interface ListingVisibilityCardProps {
  isActive: boolean;
  deactivateHref?: string;
  onActivate?: () => void;
}

export function ListingVisibilityCard({ isActive, deactivateHref, onActivate }: ListingVisibilityCardProps) {
  return (
    <section className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-5 shadow-[0_1px_2px_rgba(23,61,45,0.03)]">
      <p className="text-xs font-semibold tracking-[0.12em] text-[var(--farmer-green-700)]">LISTING VISIBILITY</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--farmer-text)]">Listing visibility</h2>
      <div className="mt-4"><ProductStatusBadge isActive={isActive} /></div>
      <p className="mt-3 text-[15px] leading-6 text-[var(--farmer-muted)]">{isActive ? "Customers can see active products in the market." : "This listing is hidden from the market. Set it active to relist it for customers."}</p>
      {isActive && deactivateHref ? <Link className="mt-5 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[#efcfca] bg-white px-4 font-semibold text-[var(--farmer-danger-text)] transition-colors hover:bg-[var(--farmer-danger-bg)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-danger-text)]" href={deactivateHref}>Deactivate product</Link> : null}
      {!isActive && onActivate ? <button className="mt-5 inline-flex min-h-11 items-center rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] bg-white px-4 font-semibold text-[var(--farmer-green-800)] transition-colors hover:bg-[var(--farmer-sage-50)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={onActivate} type="button">Set listing active</button> : null}
    </section>
  );
}

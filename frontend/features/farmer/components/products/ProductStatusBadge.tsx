interface ProductStatusBadgeProps {
  isActive: boolean;
}

export function ProductStatusBadge({ isActive }: ProductStatusBadgeProps) {
  const label = isActive ? "Active" : "Inactive";
  const className = isActive
    ? "bg-[var(--farmer-success-bg)] text-[var(--farmer-success-text)]"
    : "bg-[var(--farmer-sage-50)] text-[var(--farmer-muted)]";

  return <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${className}`}><span aria-hidden="true" className="size-1.5 rounded-full bg-current" />{label}</span>;
}

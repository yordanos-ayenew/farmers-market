export function ProductTableSkeleton() {
  return <div aria-busy="true" className="animate-pulse overflow-hidden rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)]"><div className="h-14 bg-[var(--farmer-sage-50)]" /><div className="space-y-px">{Array.from({ length: 3 }, (_, index) => <div className="h-20 bg-[var(--farmer-surface)]" key={index} />)}</div></div>;
}

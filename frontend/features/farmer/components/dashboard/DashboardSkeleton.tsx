export function DashboardSkeleton() {
  return <div aria-busy="true" className="animate-pulse space-y-8"><div className="h-52 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-sage-100)]" /><div className="grid gap-5 sm:grid-cols-2"><div className="h-44 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" /><div className="h-44 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" /></div><div className="h-64 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-surface)]" /></div>;
}

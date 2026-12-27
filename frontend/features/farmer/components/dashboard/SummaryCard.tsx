import { FarmerIcon, type FarmerIconName } from "../navigation/FarmerIcon";

interface SummaryCardProps {
  label: string;
  value?: number;
  helper?: string;
  icon: FarmerIconName;
  tone: "green" | "amber";
  error?: boolean;
  onRetry?: () => void;
}

export function SummaryCard({ label, value, helper, icon, tone, error = false, onRetry }: SummaryCardProps) {
  const iconBackground = tone === "green" ? "bg-[var(--farmer-sage-100)] text-[var(--farmer-green-700)]" : "bg-[var(--farmer-amber-bg)] text-[var(--farmer-amber-text)]";

  return (
    <section className="min-h-44 rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6" aria-label={label}>
      <div className="flex items-center gap-3 text-[var(--farmer-muted)]"><span className={`grid size-12 place-items-center rounded-xl ${iconBackground}`}><FarmerIcon className="size-6" name={icon} /></span><span className="font-medium">{label}</span></div>
      {error ? <div className="mt-6"><p className="font-medium text-[var(--farmer-danger-text)]">Couldn’t load this metric.</p>{onRetry ? <button className="mt-3 min-h-11 rounded-[var(--farmer-radius-control)] border border-[var(--farmer-border)] px-4 font-semibold text-[var(--farmer-green-800)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--farmer-green-700)]" onClick={onRetry} type="button">Try again</button> : null}</div> : <><p className="mt-6 text-4xl font-semibold tracking-tight text-[var(--farmer-green-950)]">{value ?? "—"}</p><p className="mt-4 text-[var(--farmer-muted)]">{helper}</p></>}
    </section>
  );
}

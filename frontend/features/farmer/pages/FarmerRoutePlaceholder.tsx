interface FarmerRoutePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function FarmerRoutePlaceholder({ eyebrow, title, description }: FarmerRoutePlaceholderProps) {
  return (
    <section aria-labelledby="farmer-page-title" className="rounded-[var(--farmer-radius-card)] border border-[var(--farmer-border)] bg-[var(--farmer-surface)] p-6 sm:p-8">
      <p className="text-sm font-semibold tracking-[0.14em] text-[var(--farmer-green-700)]">{eyebrow}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl" id="farmer-page-title">{title}</h1>
      <p className="mt-3 max-w-2xl text-[var(--farmer-muted)]">{description}</p>
    </section>
  );
}

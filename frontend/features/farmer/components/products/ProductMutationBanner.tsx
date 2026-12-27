export interface ProductMutationNotice {
  title: string;
  message: string;
}

interface ProductMutationBannerProps {
  notice: ProductMutationNotice | null;
}

export function ProductMutationBanner({ notice }: ProductMutationBannerProps) {
  if (notice === null) return null;

  return (
    <section className="flex items-start gap-3 rounded-[var(--farmer-radius-card)] border border-[#cfe0bf] bg-[var(--farmer-success-bg)] px-5 py-4 text-[var(--farmer-success-text)] shadow-[0_1px_2px_rgba(23,61,45,0.03)]" role="status" aria-live="polite">
      <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/80">
        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} viewBox="0 0 24 24" className="size-3.5"><path d="m5 13 4 4L19 7" /></svg>
      </span>
      <div>
        <p className="font-semibold">{notice.title}</p>
        <p className="mt-1 text-sm sm:text-[15px]">{notice.message}</p>
      </div>
    </section>
  );
}

export interface ProductMutationNotice {
  title: string;
  message: string;
}

interface ProductMutationBannerProps {
  notice: ProductMutationNotice | null;
}

export function ProductMutationBanner({ notice }: ProductMutationBannerProps) {
  if (notice === null) return null;

  return <section className="flex gap-3 rounded-[var(--farmer-radius-card)] bg-[var(--farmer-success-bg)] p-5 text-[var(--farmer-success-text)]" role="status"><span aria-hidden="true">✓</span><div><p className="font-semibold">{notice.title}</p><p className="mt-1">{notice.message}</p></div></section>;
}

import type { ProductMutationNotice } from "./ProductMutationBanner";

let pendingProductMutationNotice: ProductMutationNotice | null = null;

export function setProductMutationNotice(notice: ProductMutationNotice): void {
  pendingProductMutationNotice = notice;
}

export function consumeProductMutationNotice(): ProductMutationNotice | null {
  const notice = pendingProductMutationNotice;
  pendingProductMutationNotice = null;
  return notice;
}

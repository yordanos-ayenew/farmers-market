import { notFound } from "next/navigation";
import ProductDetail from "@/components/product-detail";
import { mockProducts } from "@/lib/mock-data";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return mockProducts.map((product) => ({ id: product.id }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = mockProducts.find((item) => item.id === id && item.isActive);

  if (!product) notFound();

  return <ProductDetail product={product} />;
}

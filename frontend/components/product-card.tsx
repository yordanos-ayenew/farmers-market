import Image from "next/image";
import Link from "next/link";
import type { MockProduct } from "@/lib/mock-data";

export default function ProductCard({ product }: { product: MockProduct }) {
  const soldOut = product.stockQuantity <= 0;
  const lowStock = !soldOut && product.stockQuantity <= 5;
  const status = soldOut ? "Sold out" : lowStock ? "Low stock" : "In stock";

  return (
    <Link className="product-card" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
      <div className="product-image-wrap">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 620px) 50vw, (max-width: 980px) 33vw, 25vw"
            className="product-image"
          />
        ) : (
          <div className="product-placeholder" aria-label={`${product.name} image unavailable`} />
        )}
      </div>
      <div className="product-info">
        <div className="product-title-row">
          <h3>{product.name}</h3>
          <span className={`stock-badge ${soldOut ? "sold-out" : lowStock ? "low-stock" : "in-stock"}`}>{status}</span>
        </div>
        <p className="product-farm">{product.farmerName} · {product.location}</p>
        <p className="product-price"><strong>{product.priceEtb} ETB</strong><span>/ {product.unit}</span></p>
      </div>
    </Link>
  );
}

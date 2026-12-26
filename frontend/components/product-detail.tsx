"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { MockProduct } from "@/lib/mock-data";
import { addProductToCart } from "@/lib/cart-storage";
import { PinIcon } from "@/components/icons/market-icons";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

function QuantityOrderControl({ product }: { product: MockProduct }) {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const soldOut = product.stockQuantity <= 0;

  function updateQuantity(nextQuantity: number) {
    setQuantity(Math.min(product.stockQuantity, Math.max(1, nextQuantity)));
    setError(null);
  }

  function addToOrder() {
    const message = addProductToCart(product, quantity);
    if (message) {
      setError(message);
      return;
    }
    router.push("/order");
  }

  return (
    <div className="detail-order-area">
      <div className="detail-order-controls">
        <div className="quantity-control" aria-label="Choose quantity">
          <button type="button" aria-label="Decrease quantity" disabled={soldOut || quantity <= 1} onClick={() => updateQuantity(quantity - 1)}>−</button>
          <span>{quantity} {product.unit}</span>
          <button type="button" aria-label="Increase quantity" disabled={soldOut || quantity >= product.stockQuantity} onClick={() => updateQuantity(quantity + 1)}>+</button>
        </div>
        <button className="add-order-button" type="button" disabled={soldOut} onClick={addToOrder}>
          {soldOut ? "Sold out" : "Add to order"}
        </button>
      </div>
      {error && <p className="added-message" role="alert">{error}</p>}
    </div>
  );
}

export default function ProductDetail({ product }: { product: MockProduct }) {
  const soldOut = product.stockQuantity <= 0;
  const stockText = soldOut ? "Currently unavailable" : `${product.stockQuantity} ${product.unit} available`;

  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="detail-main">
        <Link className="back-to-market" href="/#market">‹ <span>Browse market</span></Link>
        <div className="product-detail-layout">
          <div className="detail-image-frame">
            {product.imageUrl ? (
              <Image src={product.imageUrl} alt={product.name} fill priority sizes="(max-width: 760px) 100vw, 50vw" className="detail-image" />
            ) : <div className="detail-image-fallback" role="img" aria-label={`${product.name} image unavailable`} />}
          </div>
          <section className="detail-content" aria-labelledby="product-name">
            <div className="detail-badges">
              <span className="detail-category">{product.category}</span>
              <span className={`stock-badge ${soldOut ? "sold-out" : "in-stock"}`}>{soldOut ? "Sold out" : "In stock"}</span>
            </div>
            <h1 id="product-name">{product.name}</h1>
            <p className="detail-description">{product.description} Each item is carefully grown and harvested for a fresh, seasonal taste.</p>
            <p className="detail-price"><strong>{product.priceEtb} ETB</strong><span>/ {product.unit}</span><span className="availability">· {stockText}</span></p>

            <div className="grower-card">
              <p className="detail-label">Grown by</p>
              <p className="grower-name">{product.farmerName}</p>
              <p className="grower-location">{product.location}</p>
            </div>

            <QuantityOrderControl product={product} />

            <aside className="pickup-card">
              <p className="pickup-card-title"><PinIcon /> Pickup only</p>
              <p className="pickup-location">Pickup from {product.farmerName} · {product.location}</p>
              <p className="pickup-description">Arrange a pickup time with the farmer after confirmation. Payment is handled outside Farmers Market.</p>
            </aside>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

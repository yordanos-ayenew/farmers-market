"use client";

import { useMemo, useState } from "react";
import { mockCategories, mockLocations, mockProducts, type MockProduct } from "@/lib/mock-data";
import { PinIcon, SearchIcon } from "@/components/icons/market-icons";
import ProductCard from "@/components/product-card";

export default function ProductCatalogue() {
  const [products, setProducts] = useState<MockProduct[]>(() =>
    mockProducts.filter((product) => product.isActive),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>("All");
  const [location, setLocation] = useState<string>("All locations");
  const [query, setQuery] = useState("");
  const categories = ["All", ...mockCategories];

  function loadProducts() {
    setLoading(true);
    setError(null);
    try {
      setProducts(mockProducts.filter((product) => product.isActive));
    } catch {
      setError("We could not load market products right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesLocation = location === "All locations" || product.location === location;
      const searchText = `${product.name} ${product.farmerName} ${product.location}`.toLowerCase();
      return matchesCategory && matchesLocation && (!normalizedQuery || searchText.includes(normalizedQuery));
    });
  }, [products, category, location, query]);

  function clearFilters() {
    setCategory("All");
    setLocation("All locations");
    setQuery("");
  }

  return (
    <section id="market" className="catalogue" aria-labelledby="catalogue-title">
      <div className="search-row">
        <label className="search-field">
          <SearchIcon />
          <span className="sr-only">Search products or farmers</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product or farmer" />
        </label>
        <label className="location-select">
          <PinIcon />
          <span className="sr-only">Filter products by location</span>
          <select value={location} onChange={(event) => setLocation(event.target.value)}>
            {mockLocations.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="filter-row" aria-label="Filter by category">
        {categories.map((item) => (
          <button key={item} type="button" className={`filter-chip ${category === item ? "selected" : ""}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <div className="section-heading">
        <h2 id="catalogue-title">Browse the market</h2>
        <span>{loading ? "Loading…" : `${filteredProducts.length} ${filteredProducts.length === 1 ? "product" : "products"}`}</span>
      </div>
      {loading ? (
        <div className="catalogue-skeleton-grid" role="status" aria-label="Loading products">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="skeleton-product-card" key={index} />
          ))}
        </div>
      ) : error ? (
        <div className="empty-state" role="alert">
          <span className="empty-icon"><SearchIcon /></span>
          <h3>Could not load products</h3>
          <p>{error}</p>
          <button type="button" onClick={loadProducts}>Try again</button>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon"><SearchIcon /></span>
          <h3>No products found</h3>
          <p>Try another product name, category, or location.</p>
          <button type="button" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </section>
  );
}

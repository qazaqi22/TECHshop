import "../styles/LaptopCard.css";
import "../styles/Catalog.css";
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import LaptopGrid from "./LaptopGrid";
import { allProducts } from "../data/catalog";
import { discountPercent } from "../pages/Offers/offerPrices";
import { slugify } from "../data/brands";
import type { Laptop } from "../types/Laptop";

export interface Tab {
  label: string;
  slug: string;
  test: (product: Laptop) => boolean;
}

export const tab = (label: string, test: (product: Laptop) => boolean): Tab =>
  ({ label, slug: slugify(label), test });

interface CategoryPageProps {
  category: string;
  title: string;
  description: string;
  belongsTo: (product: Laptop) => boolean;
  tabs?: Tab[];
}

export default function CategoryPage({ category, title, description, belongsTo, tabs }: CategoryPageProps) {
  const [params] = useSearchParams();
  const key = category;
  const search = (params.get("search") || "").toLowerCase();
  const activeTab = tabs?.find((t) => t.slug === params.get("type")) ?? tabs?.[0];

  const results = useMemo(() => {
    const list = allProducts.filter((product) => {
      const matchesSearch = !search || `${product.name} ${product.brand} ${product.processor} ${product.graphics}`.toLowerCase().includes(search);
      return matchesSearch && belongsTo(product) && (!activeTab || activeTab.test(product));
    });
    // Offers page: biggest discount first
    if (key === "offers") list.sort((a, b) => discountPercent(b.id, b.price) - discountPercent(a.id, a.price));
    return list;
  }, [key, search, activeTab, belongsTo]);

  return <main className={`container standard-page${key === "monitors" ? " monitors-page" : ""}`}>
    <p className="eyebrow">{key === "offers" ? "ON SALE NOW" : "HARDWARE CATALOGUE"}</p>
    <h1>{search ? `SEARCH RESULTS FOR "${search}"` : title}</h1>
    <p className="muted category-description">{description}</p>
    {tabs && !search && <nav className="chip-row" aria-label={`${title} filters`}>
      {tabs.map((t) => <Link key={t.slug} className={`chip ${t === activeTab ? "active" : ""}`} aria-current={t === activeTab ? "page" : undefined}
        to={t.slug === "all" ? `/category/${key}` : `/category/${key}?type=${t.slug}`}>{t.label}</Link>)}
    </nav>}
    {key === "monitors" && <p className="muted small">USD reference prices from B&amp;H, checked December 12, 2026. Prices may change.</p>}
    <p className="muted">{results.length} {key === "offers" ? "products on sale" : "products available"}</p>
    {results.length ? <LaptopGrid laptops={results} /> : <div className="empty-state"><h2>No products found</h2><p>Try another search term or browse another category.</p></div>}
  </main>;
}

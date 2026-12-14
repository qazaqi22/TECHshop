import "../styles/LaptopCard.css";
import "../styles/Catalog.css";
import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import LaptopGrid from "../components/LaptopGrid";
import { allProducts } from "../data/catalog";
import { discountPercent, oldPriceOf } from "../data/offers";
import { slugify } from "../data/brands";
import type { Laptop } from "../types/Laptop";

const categoryInfo: Record<string, { title: string; description: string }> = {
  laptops: { title: "LAPTOPS", description: "Portable performance for gaming, creativity, study and work." },
  desktops: { title: "DESKTOP PCS", description: "Powerful desktop systems built for gaming, productivity and creative work." },
  monitors: { title: "MONITORS", description: "Compare gaming, ultrawide and everyday displays by size, resolution and refresh rate." },
  "keyboards-mics": { title: "KEYBOARDS & MICS", description: "Mechanical, wireless and gaming keyboards, plus USB and studio microphones for gaming, streaming and calls." },
  audio: { title: "AUDIO", description: "Headphones and gaming headsets for immersive sound every day." },
  "gaming-chairs": { title: "GAMING CHAIRS", description: "Comfortable, adjustable chairs built for long gaming and work sessions." },
  "gaming-accessories": { title: "GAMING ACCESSORIES", description: "Mice, mouse pads, controllers and streaming gear to complete your setup." },
  consoles: { title: "GAMING CONSOLES", description: "Explore the latest console experiences for home and on the go." },
  offers: { title: "SPECIAL OFFERS", description: "Every product here is on sale right now. Prices are already reduced." },
  all: { title: "ALL PRODUCTS", description: "Explore the full TECHZone hardware collection." }
};

// Pages that are split into filter tabs (chips) at the top
interface Tab { label: string; slug: string; test: (product: Laptop) => boolean }
const tab = (label: string, test: (product: Laptop) => boolean): Tab => ({ label, slug: slugify(label), test });
const pageTabs: Record<string, Tab[]> = {
  monitors: [tab("All", () => true), tab("Full HD", p => p.display.includes("1920")), tab("QHD", p => p.display.includes("2560")), tab("4K & above", p => p.display.includes("3840") || p.display.includes("5120")), tab("Ultrawide", p => p.display.includes("3440") || p.display.includes("5120"))],
  "keyboards-mics": [
    tab("All", () => true),
    tab("Keyboards", (p) => p.category === "keyboards"),
    tab("Mics", (p) => p.category === "mics")
  ],
  "gaming-accessories": [
    tab("All", () => true),
    ...["Mice", "Mouse pads", "Controllers", "Streaming", "Desk gear"].map((label) => tab(label, (p) => p.sub === label))
  ]
};

function belongsTo(product: Laptop, key: string): boolean {
  switch (key) {
    case "all": return true;
    case "offers": return oldPriceOf(product.id, product.price) !== undefined;
    case "laptops": return ["Gaming", "Workstation", "Creator"].includes(product.category);
    case "keyboards-mics": return ["keyboards", "mics"].includes(product.category);
    case "gaming-chairs": return product.category === "chairs";
    case "gaming-accessories": return product.category === "accessories";
    default: return product.category.toLowerCase() === key;
  }
}

export default function Category() {
  const { category = "laptops" } = useParams();
  const [params] = useSearchParams();
  const key = category.toLowerCase();
  const search = (params.get("search") || "").toLowerCase();
  const tabs = pageTabs[key];
  const activeTab = tabs?.find((t) => t.slug === params.get("type")) ?? tabs?.[0];
  const info = categoryInfo[key] || { title: key.toUpperCase(), description: "Explore our product collection." };

  const results = useMemo(() => {
    const list = allProducts.filter((product) => {
      const matchesSearch = !search || `${product.name} ${product.brand} ${product.processor} ${product.graphics}`.toLowerCase().includes(search);
      return matchesSearch && belongsTo(product, key) && (!activeTab || activeTab.test(product));
    });
    // Offers page: biggest discount first
    if (key === "offers") list.sort((a, b) => discountPercent(b.id, b.price) - discountPercent(a.id, a.price));
    return list;
  }, [key, search, activeTab]);

  return <main className={`container standard-page${key === "monitors" ? " monitors-page" : ""}`}>
    <p className="eyebrow">{key === "offers" ? "ON SALE NOW" : "HARDWARE CATALOGUE"}</p>
    <h1>{search ? `SEARCH RESULTS FOR "${search}"` : info.title}</h1>
    <p className="muted category-description">{info.description}</p>
    {tabs && !search && <nav className="chip-row" aria-label={`${info.title} filters`}>
      {tabs.map((t) => <Link key={t.slug} className={`chip ${t === activeTab ? "active" : ""}`} aria-current={t === activeTab ? "page" : undefined}
        to={t.slug === "all" ? `/category/${key}` : `/category/${key}?type=${t.slug}`}>{t.label}</Link>)}
    </nav>}
    {key === "monitors" && <p className="muted small">USD reference prices from B&amp;H, checked December 12, 2026. Prices may change.</p>}
    <p className="muted">{results.length} {key === "offers" ? "products on sale" : "products available"}</p>
    {results.length ? <LaptopGrid laptops={results} /> : <div className="empty-state"><h2>No products found</h2><p>Try another search term or browse another category.</p></div>}
  </main>;
}

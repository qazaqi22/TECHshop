import "../styles/LaptopCard.css";
import "../styles/Catalog.css";
import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import LaptopGrid from "../components/LaptopGrid";
import CatalogFilters from "../components/CatalogFilters";
import { allProducts } from "../data/catalog";
import { discountPercent, oldPriceOf } from "../data/offers";
import { slugify } from "../data/brands";
import { accessoryTypeOf, consoleTypeOf, inSection, platformOf, searchTextOf } from "../data/categories";
import { applyCatalogFilters, hasActiveFilters, readCatalogFilters } from "../data/catalogFilters";
import type { Laptop } from "../types/Laptop";

const categoryInfo: Record<string, { title: string; description: string }> = {
  laptops: { title: "LAPTOPS", description: "Portable performance for gaming, creativity, study and work." },
  desktops: { title: "DESKTOP PCS", description: "Powerful desktop systems built for gaming, productivity and creative work." },
  monitors: { title: "MONITORS", description: "Discover high-refresh gaming displays and vivid screens for every setup." },
  "keyboards-mics": { title: "KEYBOARDS & MICS", description: "Mechanical, wireless and gaming keyboards, plus USB and studio microphones for gaming, streaming and calls." },
  audio: { title: "AUDIO", description: "Headphones and gaming headsets for immersive sound every day." },
  "gaming-chairs": { title: "GAMING CHAIRS", description: "Comfortable, adjustable chairs built for long gaming and work sessions." },
  "gaming-accessories": { title: "GAMING ACCESSORIES", description: "Keyboards, mice, controllers, microphones and streaming gear to complete your gaming setup." },
  consoles: { title: "GAMING CONSOLES", description: "Explore the latest console experiences for home and on the go." },
  offers: { title: "SPECIAL OFFERS", description: "Every product here is on sale right now. Prices are already reduced." },
  all: { title: "ALL PRODUCTS", description: "Explore the full TECHZone hardware collection." }
};

// Pages that are split into filter tabs (chips) at the top
interface Tab { label: string; slug: string; test: (product: Laptop) => boolean }
const tab = (label: string, test: (product: Laptop) => boolean): Tab => ({ label, slug: slugify(label), test });
const pageTabs: Record<string, Tab[]> = {
  "keyboards-mics": [
    tab("All", () => true),
    tab("Keyboards", (p) => p.category === "keyboards"),
    tab("Mics", (p) => p.category === "mics")
  ],
  "gaming-accessories": [
    tab("All", () => true),
    ...["Keyboards", "Mice", "Controllers", "Streaming", "Desk gear"].map((label) => tab(label, (p) => accessoryTypeOf(p) === label))
  ],
  consoles: [
    tab("All", () => true),
    tab("Consoles", (p) => consoleTypeOf(p) === "Consoles"),
    ...["PlayStation", "Xbox", "Nintendo"].map((label) => tab(label, (p) => platformOf(p) === label)),
    tab("Controllers", (p) => consoleTypeOf(p) === "Controllers")
  ],
  offers: [
    tab("All", () => true),
    tab("Gaming accessories", (p) => inSection("gaming-accessories", p)),
    tab("Console deals", (p) => inSection("consoles", p))
  ]
};

const sectionSortValues: Record<string, string[]> = {
  "gaming-accessories": ["featured", "price-low", "price-high", "rating"],
  consoles: ["featured", "price-low", "price-high", "rating"],
  offers: ["discount", "saving", "price-low", "price-high", "rating"]
};

const FEATURED_DEAL_COUNT = 3;

function belongsTo(product: Laptop, key: string): boolean {
  switch (key) {
    case "all": return true;
    case "offers": return inSection(key, product) && oldPriceOf(product.id, product.price) !== undefined;
    case "laptops": return ["Gaming", "Workstation", "Creator"].includes(product.category);
    case "keyboards-mics": return ["keyboards", "mics"].includes(product.category);
    case "gaming-chairs": return product.category === "chairs";
    case "gaming-accessories":
    case "consoles": return inSection(key, product);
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
  const sortValues = sectionSortValues[key];
  const filters = readCatalogFilters(params);

  const tabProducts = useMemo(() => allProducts.filter((product) => {
    const matchesSearch = !search || searchTextOf(product).includes(search);
    return matchesSearch && belongsTo(product, key) && (!activeTab || activeTab.test(product));
  }), [key, search, activeTab]);

  const results = useMemo(
    () => sortValues ? applyCatalogFilters(tabProducts, filters, sortValues) : tabProducts,
    [tabProducts, sortValues, filters.brand, filters.price, filters.sort, filters.query]
  );

  const showFeaturedDeals = key === "offers" && !search && activeTab === tabs?.[0] && !hasActiveFilters(filters) && !filters.sort;
  const featuredDeals = useMemo(
    () => [...tabProducts].sort((a, b) => discountPercent(b.id, b.price) - discountPercent(a.id, a.price)).slice(0, FEATURED_DEAL_COUNT),
    [tabProducts]
  );
  const gridProducts = showFeaturedDeals ? results.filter((product) => !featuredDeals.includes(product)) : results;

  return <main className="container standard-page">
    <p className="eyebrow">{key === "offers" ? "ON SALE NOW" : "HARDWARE CATALOGUE"}</p>
    <h1>{search ? `SEARCH RESULTS FOR "${search}"` : info.title}</h1>
    <p className="muted category-description">{info.description}</p>
    {showFeaturedDeals && featuredDeals.length > 0 && <section className="offers-featured" aria-label="Featured deals">
      <div className="section-heading"><div><p className="eyebrow">TOP SAVINGS</p><h2>FEATURED DEALS</h2></div><span>The biggest discounts in the store right now</span></div>
      <LaptopGrid laptops={featuredDeals} />
    </section>}
    {tabs && !search && <nav className="chip-row" aria-label={`${info.title} filters`}>
      {tabs.map((t) => <Link key={t.slug} className={`chip ${t === activeTab ? "active" : ""}`} aria-current={t === activeTab ? "page" : undefined}
        to={t.slug === "all" ? `/category/${key}` : `/category/${key}?type=${t.slug}`}>{t.label}</Link>)}
    </nav>}
    {sortValues && <CatalogFilters products={tabProducts} sortValues={sortValues} sectionName={info.title} />}
    <p className="muted">{results.length} {key === "offers" ? "products on sale" : "products available"}</p>
    {results.length ? <LaptopGrid laptops={gridProducts} /> : <div className="empty-state"><h2>No products found</h2><p>{sortValues ? "No products match these filters. Try a different brand, price range or search term." : "Try another search term or browse another category."}</p>{sortValues && <Link className="button" to={`/category/${key}`}>Reset all filters</Link>}</div>}
  </main>;
}

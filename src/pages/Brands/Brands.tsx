import "../../styles/LaptopCard.css";
import "../../styles/Catalog.css";
import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import LaptopGrid from "../../components/LaptopGrid";
import ProductImage from "../../components/ProductImage";
import { allProducts } from "../../data/catalog";
import { getCompanies } from "../../data/brands";

export default function Brands() {
  const { company } = useParams();
  const [params] = useSearchParams();
  const fullCatalogue = params.get("view") === "all";
  const companies = useMemo(() => getCompanies(allProducts), []);
  const checked = useMemo(() => getCompanies(allProducts.filter(p => p.sourceUrl)), []);
  const visible = fullCatalogue ? companies : checked;
  const selected = company ? companies.find(c => c.slug === company) : undefined;
  const shown = selected ? [selected] : visible;
  const href = (slug: string) => `/brands/${slug}${fullCatalogue ? "?view=all" : ""}`;

  return <main className="container standard-page">
    <p className="eyebrow">SHOP BY MANUFACTURER</p>
    <h1>OUR BRANDS</h1>
    <p className="muted category-description">Find the names behind your setup. Explore their products, compare specifications and discover what fits your budget.</p>
    <nav className="chip-row" aria-label="Catalogue selection">
      <Link className={`chip ${!fullCatalogue ? "active" : ""}`} to="/brands">Featured brands</Link>
      <Link className={`chip ${fullCatalogue ? "active" : ""}`} to="/brands?view=all">Full catalogue <b>{companies.length}</b></Link>
    </nav>
    {!company && <div className="brand-directory">
      {visible.map(c => {
        const products = c.products.filter(p => p.sourceUrl);
        const preferredIds: Record<string, number> = { asus: 213, acer: 216, shure: 703, razer: 802 };
        const featured = products.find(p => p.id === preferredIds[c.slug]) ?? products[0];
        const from = products.length ? Math.min(...products.map(p => p.price)) : undefined;
        return <div className="brand-tile" key={c.slug}>
          {featured && <Link className="brand-tile-image" to={`/product/${featured.id}`} aria-label={`${featured.brand} ${featured.name}`}>
            <ProductImage key={featured.id} product={featured} />
          </Link>}
          <Link className="brand-tile-copy" to={href(c.slug)}><h2>{c.name}</h2><p>{c.categories.join(" · ")}</p>
            <span>{from !== undefined ? `From $${from.toLocaleString("en-US", { minimumFractionDigits: 2 })}` : `${c.products.length} products`}</span><span className="brand-tile-link">Explore →</span></Link>
        </div>;
      })}
    </div>}
    {company && !selected && <div className="empty-state"><h2>Brand not found</h2><Link className="button" to="/brands">See all brands</Link></div>}
    {selected && <p className="brand-back"><Link to="/brands">← All featured brands</Link></p>}
    {!fullCatalogue && <p className="muted small brand-price-note">Featured listings: US retail reference prices from B&amp;H, checked December 12, 2026. Prices may change.</p>}
    {(!company || selected) && shown.map(c => {
      const products = fullCatalogue ? c.products : c.products.filter(p => p.sourceUrl);
      return <section className="brand-section" key={c.slug}>
        <div className="brand-heading"><div><h2>{c.name}</h2><p>{c.categories.join(" · ")} · {products.length} products</p></div>
          {selected ? <Link to={`/brands/${c.slug}${fullCatalogue ? "" : "?view=all"}`}>{fullCatalogue ? "Featured listings" : "View full brand catalogue"}</Link> : <Link to={href(c.slug)}>Explore brand →</Link>}
        </div>
        {products.length ? <LaptopGrid laptops={selected ? products : products.slice(0, 3)} /> : <div className="empty-state"><p>No checked listings for this brand yet.</p><Link className="button" to={`/brands/${c.slug}?view=all`}>View original catalogue</Link></div>}
      </section>;
    })}
  </main>;
}

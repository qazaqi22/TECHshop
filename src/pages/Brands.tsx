import "../styles/LaptopCard.css";
import "../styles/Catalog.css";
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import LaptopGrid from "../components/LaptopGrid";
import { allProducts } from "../data/catalog";
import { getCompanies } from "../data/brands";

export default function Brands() {
  const { company } = useParams();
  const companies = useMemo(() => getCompanies(allProducts), []);
  const selected = company ? companies.find((c) => c.slug === company) : undefined;
  const shown = selected ? [selected] : companies;

  return <main className="container standard-page">
    <p className="eyebrow">SHOP BY COMPANY</p>
    <h1>OUR BRANDS</h1>
    <p className="muted category-description">Browse the store by manufacturer. Pick a company to see everything it makes.</p>
    <nav className="chip-row" aria-label="Brands">
      <Link className={`chip ${!selected ? "active" : ""}`} to="/brands">All brands <b>{companies.length}</b></Link>
      {companies.map((c) => <Link key={c.slug} className={`chip ${c === selected ? "active" : ""}`} aria-current={c === selected ? "page" : undefined} to={`/brands/${c.slug}`}>{c.name} <b>{c.products.length}</b></Link>)}
    </nav>
    {company && !selected && <div className="empty-state"><h2>Brand not found</h2><p>We could not find that company. Pick one from the list above.</p><Link className="button" to="/brands">See all brands</Link></div>}
    {shown.map((c) => <section className="brand-section" key={c.slug} id={c.slug}>
      <div className="brand-heading">
        <div className="brand-title">
          <span className="brand-monogram" aria-hidden="true">{c.name.slice(0, 2).toUpperCase()}</span>
          <div><h2>{c.name}</h2><p>{c.categories.join(", ")}</p></div>
        </div>
        {selected ? <span className="muted small">{c.products.length} products</span> : <Link to={`/brands/${c.slug}`}>View {c.name} only</Link>}
      </div>
      <LaptopGrid laptops={c.products} />
    </section>)}
  </main>;
}

import "../styles/LaptopCard.css";
import { useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import LaptopGrid from "../components/LaptopGrid";
import { laptops } from "../data/laptops";

export default function Category() {
  const { category = "laptops" } = useParams();
  const [params] = useSearchParams();
  const search = (params.get("search") || "").toLowerCase();
  const results = useMemo(() => laptops.filter((l) => {
    const matchesSearch = !search || `${l.name} ${l.brand} ${l.processor}`.toLowerCase().includes(search);
    const matchesCategory = ["laptops", "all", "offers", "brands"].includes(category.toLowerCase()) ||
      l.category.toLowerCase() === category.toLowerCase();
    return matchesSearch && matchesCategory;
  }), [category, search]);
  return <main className="container standard-page">
    <p className="eyebrow">HARDWARE CATALOGUE</p><h1>{search ? `Search results for "${search}"` : category.toUpperCase()}</h1>
    <p className="muted">{results.length} matching products</p>
    {results.length ? <LaptopGrid laptops={results} /> : <div className="empty-state"><h2>No products found</h2><p>Try another search term or browse all laptops.</p></div>}
  </main>;
}
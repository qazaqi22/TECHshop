import "../styles/Home.css";
import { useMemo, useState } from "react";
import HeroSection from "../components/HeroSection";
import LaptopGrid from "../components/LaptopGrid";
import ThermalComparison from "../components/ThermalComparison";
import { laptops } from "../data/laptops";

export default function Home() {
  const [sort, setSort] = useState("featured");
  const products = useMemo(() => {
    const copy = [...laptops];
    if (sort === "low") copy.sort((a, b) => a.price - b.price);
    if (sort === "high") copy.sort((a, b) => b.price - a.price);
    if (sort === "rating") copy.sort((a, b) => b.rating - a.rating);
    return copy;
  }, [sort]);
  return <main className="container page-main">
    <HeroSection />
    <section className="registry-section">
      <div className="section-heading"><div><h2>TACTICAL HARDWARE REGISTRY</h2><p><span className="online-dot" /> {laptops.length} Units Online</p></div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option>
        </select>
      </div>
      <LaptopGrid laptops={products} />
    </section>
    <ThermalComparison />
  </main>;
}
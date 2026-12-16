import "../styles/About.css";
import { Link } from "react-router-dom";
import { allProducts } from "../data/catalog";
import { getCompanies } from "../data/brands";
import { categoryLabel } from "../data/categories";
import { assetUrl } from "../data/assets";

export default function About() {
  const brands = getCompanies(allProducts).length;
  const categories = new Set(allProducts.map(p => categoryLabel(p.category))).size;
  return <main className="container standard-page about-page">
    <section className="about-hero">
      <div className="about-intro">
        <p className="eyebrow">WHO WE ARE / TECHZONE</p>
        <h1>Good hardware.<br /><span>Better setups.</span></h1>
        <p>TECHZone is a technology catalogue for people who love gaming, building PCs and getting more out of their everyday setup.</p>
        <p>From your first laptop to your next monitor or gaming accessory, we bring products, specifications and prices together in one place, so finding the right upgrade is a little easier.</p>
        <div className="about-actions"><Link className="button" to="/category/all">Explore the catalogue →</Link><Link className="button button-outline" to="/brands">Browse brands</Link></div>
      </div>
      <div className="about-hero-photo">
        <img src={assetUrl("/images/stock/unsplash-1593640408182-31c70c8268f5.webp")} alt="Desktop computer and monitor setup" />
        <div><p className="eyebrow">THE TECHZONE IDEA</p><strong>Build a setup that works for you.</strong></div>
      </div>
    </section>
    <div className="about-numbers">
      <div><strong>{allProducts.length}</strong><span>Products in our catalogue</span></div>
      <div><strong>{brands}</strong><span>Brands to explore</span></div>
      <div><strong>{categories}</strong><span>Hardware categories</span></div>
    </div>
    <section className="about-section"><p className="eyebrow">WHAT YOU CAN FIND</p><h2>Everything starts with your setup.</h2>
      <div className="about-categories">
        <Link to="/category/laptops"><span>01 / COMPUTERS</span><h3>Power for work and play</h3><p>Explore laptops and desktop PCs for gaming, study, design and everyday tasks.</p><strong>Browse computers →</strong></Link>
        <Link to="/category/monitors"><span>02 / DISPLAYS</span><h3>See the difference</h3><p>Find a display that fits your desk, from everyday Full HD monitors to high-refresh OLED screens.</p><strong>Browse monitors →</strong></Link>
        <Link to="/category/gaming-accessories"><span>03 / GEAR</span><h3>Complete your space</h3><p>Discover gaming accessories, keyboards, audio equipment and more to make your setup your own.</p><strong>Browse gear →</strong></Link>
      </div>
    </section>
    <section className="about-bottom"><div><p className="eyebrow">OUR APPROACH</p><h2>Find what matters to you.</h2><p>Browse by brand or category, compare the important specs, and save the products you like. TECHZone is a catalogue and shopping-interface project; prices are reference information and may change.</p></div><Link className="button button-outline" to="/contact">Get in touch →</Link></section>
  </main>;
}

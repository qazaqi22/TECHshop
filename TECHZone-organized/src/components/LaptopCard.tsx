import "../styles/LaptopCard.css";
import { Link } from "react-router-dom";
import type { Laptop } from "../types/Laptop";
import { useStore } from "../context/StoreContext";

export default function LaptopCard({ laptop }: { laptop: Laptop }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${laptop.id}`}><img src={laptop.image} alt={laptop.name} /></Link>
      <span className="product-badge">{laptop.badge}</span>
      <button className={`heart-button ${isWishlisted(laptop.id) ? "active" : ""}`} onClick={() => toggleWishlist(laptop.id)} aria-label="Toggle wishlist">{isWishlisted(laptop.id) ? "♥" : "♡"}</button>
    </div>
    <div className="product-info">
      <p className="eyebrow">{laptop.brand}</p>
      <Link className="product-name" to={`/product/${laptop.id}`}>{laptop.name}</Link>
      <div className="rating">★ {laptop.rating}</div>
      <div className="spec-mini"><span>• {laptop.graphics}</span><span>• {laptop.processor}</span><span>• {laptop.display}</span><span>• {laptop.ram}</span></div>
      <div className="benchmark">{laptop.benchmark}</div>
      <p className="muted small">Cooling: {laptop.cooling}</p>
      <p className="muted small">Chassis mass: {laptop.weight}</p>
      <div className="product-bottom"><strong>${laptop.price.toLocaleString("en-US")}</strong><Link to={`/product/${laptop.id}`}>View full specifications →</Link></div>
      <button className="button add-button" onClick={() => addToCart(laptop)}>Add to cart</button>
    </div>
  </article>;
}
import "../styles/ProductDetails.css";
import { Link, useParams } from "react-router-dom";
import { laptops } from "../data/laptops";
import { useStore } from "../context/StoreContext";

export default function ProductDetails() {
  const { id } = useParams();
  const laptop = laptops.find((item) => item.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  if (!laptop) return <main className="container empty-state"><h2>Product not found</h2><Link to="/">Return home</Link></main>;
  return <main className="container detail-page">
    <p className="breadcrumb"><Link to="/">Home</Link> / <Link to="/category/laptops">Laptops</Link> / {laptop.name}</p>
    <div className="detail-layout">
      <div className="detail-image"><img src={laptop.image} alt={laptop.name} /></div>
      <div className="detail-copy">
        <p className="eyebrow">{laptop.brand}</p><h1>{laptop.name}</h1><div className="rating">★ {laptop.rating} / 5.0</div>
        <p className="detail-description">{laptop.description}</p>
        <div className="detail-price">${laptop.price.toLocaleString("en-US")}</div>
        <p className="muted small">Availability: <span className="available">In stock</span></p>
        <div className="detail-actions"><button className="button" onClick={() => addToCart(laptop)}>Add to cart</button><button className="button button-outline" onClick={() => toggleWishlist(laptop.id)}>{isWishlisted(laptop.id) ? "♥ Saved" : "♡ Add to wishlist"}</button></div>
      </div>
    </div>
    <section className="specification-section"><p className="eyebrow">TECHNICAL DATA</p><h2>FULL SPECIFICATIONS</h2>
      <div className="spec-table">
        {[
          ["Processor", laptop.processor], ["Graphics", laptop.graphics], ["Memory", laptop.ram],
          ["Storage", laptop.storage], ["Display", laptop.display], ["Cooling", laptop.cooling],
          ["Weight", laptop.weight], ["Performance", laptop.benchmark]
        ].map(([label, value]) => <div className="spec-row" key={label}><strong>{label}</strong><span>{value}</span></div>)}
      </div>
    </section>
  </main>;
}
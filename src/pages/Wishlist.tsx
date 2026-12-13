import "../styles/Cart.css";
import { Link } from "react-router-dom";
import LaptopCard from "../components/LaptopCard";
import { useStore } from "../context/StoreContext";
import { allProducts } from "../data/catalog";

export default function Wishlist() {
  const { wishlist } = useStore();
  const saved = allProducts.filter((l) => wishlist.includes(l.id));
  return <main className="container standard-page"><p className="eyebrow">SAVED HARDWARE</p><h1>WISHLIST</h1>
    {saved.length ? <div className="product-grid">{saved.map((l) => <LaptopCard key={l.id} laptop={l} />)}</div> : <div className="empty-state"><h2>Your wishlist is empty</h2><p>Save products using the heart icon on any product card.</p><Link className="button" to="/">Explore products</Link></div>}
  </main>;
}
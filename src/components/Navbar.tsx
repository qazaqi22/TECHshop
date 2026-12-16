import "../styles/Navbar.css";
import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const { cart, wishlist } = useStore();
  return (
    <header className="site-header">
      <div className="header-top container">
        <Link to="/" className="brand"><span className="brand-mark">▣</span> TECH<span>Zone</span></Link>
        <SearchBar />
        <div className="header-actions">
          <span className="currency">USD / USD</span>
          <Link to="/wishlist">Wishlist <b>{wishlist.length}</b></Link>
          <Link to="/cart">Cart <b>{cart.length}</b></Link>
          <Link to="/account">Account</Link>
        </div>
      </div>
      <nav className="nav-row container">
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/games">Games</NavLink>
         
          <NavLink to="/category/laptops">Laptops</NavLink>
          <NavLink to="/category/desktops">Desktops</NavLink>
          <NavLink to="/category/monitors">Monitors</NavLink>
          <NavLink to="/category/keyboards-mics">Keyboards & Mics</NavLink>
          <NavLink to="/category/audio">Audio</NavLink>
          <NavLink to="/category/gaming-chairs">Gaming Chairs</NavLink>
          <NavLink to="/category/gaming-accessories">Gaming Accessories</NavLink>
          <NavLink to="/category/consoles">Consoles</NavLink>
          <NavLink to="/category/offers">Offers</NavLink>
          <NavLink to="/brands">Brands</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>
        <span className="dispatch"><i /> LIVE DISPATCH: ONLINE</span>
      </nav>
    </header>
  );
}
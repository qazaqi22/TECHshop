import "../styles/Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div>
        <Link to="/" className="brand"><span className="brand-mark">▣</span> TECH<span>Zone</span></Link>
        <p>Engineering the pinnacle of competitive esports hardware, extreme performance systems, and immersive audiovisual gear for enthusiasts globally.</p>
        <label className="eyebrow">TECHZONE TELEMETRY DISPATCH</label>
        <form className="newsletter" onSubmit={(e) => { e.preventDefault(); alert("Thanks for subscribing!"); }}>
          <input type="email" required placeholder="Enter your email..." />
          <button className="button button-small">Subscribe</button>
        </form>
      </div>
      <div><h4>PRODUCTS</h4><Link to="/category/laptops">Pro Laptops</Link><Link to="/category/desktops">Liquid Rigs</Link><Link to="/category/monitors">OLED Displays</Link><Link to="/category/keyboards-mics">Keyboards & Mics</Link><Link to="/category/gaming-chairs">Gaming Chairs</Link><Link to="/category/gaming-accessories">Gaming Accessories</Link></div>
      <div><h4>SUPPORT & RMA</h4><Link to="/contact">Customer Support</Link><Link to="/contact">OEM Warranty Claim</Link><Link to="/contact">Order Telemetry</Link><Link to="/contact">Replacement Policy</Link></div>
      <div><h4>COMMUNITY</h4><a href="#community">TECHZone Esports Circuit</a><a href="#community">Overclock Hall of Fame</a><a href="#community">LAN Tournaments</a><a href="#community">Creator Program</a></div>
    </div>
    <div className="container footer-bottom"><span>256-Bit Hardware Encrypted Checkout · © 2025 TECHZone. All rights reserved.</span><span>VISA　 MASTERCARD　 APPLE PAY</span></div>
  </footer>;
}
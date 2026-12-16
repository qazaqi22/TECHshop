import { Link, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Category from "./pages/Category";
import Brands from "./pages/Brands";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Account from "./pages/Account";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Games from "./pages/Games";

export default function App() {
  return <div className="app-shell">
    <ScrollToTop />
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/category/brands" element={<Navigate to="/brands" replace />} />
      <Route path="/category/keyboards" element={<Navigate to="/category/keyboards-mics" replace />} />
      <Route path="/category/mics" element={<Navigate to="/category/keyboards-mics?type=mics" replace />} />
      <Route path="/category/:category" element={<Category />} />
      <Route path="/gaming-accessories" element={<Navigate to="/category/gaming-accessories" replace />} />
      <Route path="/consoles" element={<Navigate to="/category/consoles" replace />} />
      <Route path="/offers" element={<Navigate to="/category/offers" replace />} />
      <Route path="/brands" element={<Brands />} />
      <Route path="/brands/:company" element={<Brands />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/account" element={<Account />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/games" element={<Games />} />
      <Route path="*" element={<main className="container empty-state"><h1>404 - Page not found</h1><Link to="/">Go home</Link></main>} />
    </Routes>
    <Footer />
  </div>;
}
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Footer from "./components/Footer";
import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import CategoryRouter from "./components/CategoryRouter";
import NotFound from "./pages/NotFound/NotFound";
import Brands from "./pages/Brands/Brands";
import Cart from "./pages/Cart/Cart";
import Wishlist from "./pages/Wishlist/Wishlist";
import Account from "./pages/Account/Account";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Games from "./pages/Games/Games";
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
      <Route path="/category/:category" element={<CategoryRouter />} />
      <Route path="/brands" element={<Brands />} />
      <Route path="/brands/:company" element={<Brands />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/account" element={<Account />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/games" element={<Games />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </div>;
}
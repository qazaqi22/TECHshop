import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Category from "./pages/Category";

import About from "./pages/About";
import Account from "./pages/Account";
import Contact from "./pages/Contact";
import Games from "./pages/Games";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/category/:category" element={<Category />} />

       

        <Route path="/about" element={<About />} />

        <Route path="/account" element={<Account />} />

        <Route path="/contact" element={<Contact />} />

        {/* Games Page */}
        <Route path="/games" element={<Games />} />

        <Route
          path="*"
          element={
            <main className="container empty-state">
              <h1>404 - Page not found</h1>
              <a href="/">Go home</a>
            </main>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
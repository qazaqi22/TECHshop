import "../styles/Cart.css";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { isNA } from "../data/categories";
import { oldPriceOf } from "../data/offers";

export default function Cart() {
  const { cart, removeFromCart } = useStore();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const savings = cart.reduce((sum, item) => sum + (oldPriceOf(item.id, item.price) ?? item.price) - item.price, 0);
  return <main className="container standard-page"><p className="eyebrow">YOUR SELECTION</p><h1>SHOPPING CART</h1>
    {!cart.length ? <div className="empty-state"><h2>Your cart is empty</h2><p>Explore the hardware registry and add a laptop.</p><Link className="button" to="/">Browse laptops</Link></div> :
    <div className="cart-layout"><div className="cart-list">{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div><h3>{item.name}</h3><p className="muted">{isNA(item.processor) ? item.brand : item.processor}</p><strong>${item.price.toLocaleString("en-US")}</strong>{oldPriceOf(item.id, item.price) && <> <s className="old-price">${oldPriceOf(item.id, item.price)!.toLocaleString("en-US")}</s></>}</div><button className="text-button" onClick={() => removeFromCart(item.id)}>Remove</button></article>)}</div>
      <aside className="summary-card"><h2>ORDER SUMMARY</h2><div className="summary-line"><span>Subtotal</span><strong>${total.toLocaleString("en-US")}</strong></div>{savings > 0 && <div className="summary-line"><span>Sale savings included</span><strong>${savings.toLocaleString("en-US")}</strong></div>}<div className="summary-line"><span>Shipping</span><span>Calculated at checkout</span></div><div className="summary-total"><span>Total</span><strong>${total.toLocaleString("en-US")}</strong></div><button className="button full-width" onClick={() => alert("Checkout demo: connect a payment service to accept real orders.")}>Proceed to checkout</button></aside></div>}
  </main>;
}
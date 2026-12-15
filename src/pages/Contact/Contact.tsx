import "../../styles/Cart.css";
export default function Contact() {
  return <main className="container standard-page narrow-page"><p className="eyebrow">SUPPORT & RMA</p><h1>CONTACT TECHZONE</h1><p className="muted">Send a message to our demo support team.</p><form className="account-form" onSubmit={(e) => { e.preventDefault(); alert("Your demo message has been submitted."); }}>
    <label>Your name<input required placeholder="Full name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label>
    <label>Subject<input required placeholder="How can we help?"/></label><label>Message<textarea required rows={5} placeholder="Write your message..."/></label>
    <button className="button full-width">Send message</button>
  </form></main>;
}
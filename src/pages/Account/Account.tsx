import "../../styles/Cart.css";
export default function Account() {
  return <main className="container standard-page narrow-page"><p className="eyebrow">CUSTOMER PORTAL</p><h1>ACCOUNT ACCESS</h1><form className="account-form" onSubmit={(e) => { e.preventDefault(); alert("Demo form only. Add authentication to create real accounts."); }}>
    <label>Email address<input type="email" required placeholder="you@example.com"/></label>
    <label>Password<input type="password" required minLength={6} placeholder="Enter your password"/></label>
    <button className="button full-width">Sign in</button>
    <p className="muted small">This is a front-end demonstration. Real sign-in requires a secure authentication backend.</p>
  </form></main>;
}
import "../styles/ProductDetails.css";
import { Link, useParams } from "react-router-dom";
import { allProducts } from "../data/catalog";
import { useStore } from "../context/StoreContext";
import { categoryHref, categoryLabel, isNA, sectionLabel } from "../data/categories";
import { discountPercent, oldPriceOf } from "../data/offers";
import { photoOf } from "../data/productImages";

export default function ProductDetails() {
  const { id } = useParams();
  const laptop = allProducts.find((item) => item.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  if (!laptop) {
    return <main className="container empty-state"><p className="eyebrow">TECHZONE STORE</p><h2>Product not found</h2><p>The product you're looking for may have been removed.</p><Link className="button" to="/">Back to home</Link></main>;
  }

  const photo = photoOf(laptop.id);
  const hardware: [string, string][] = [
    ["Processor", laptop.processor], ["Graphics card", laptop.graphics],
    ["Memory (RAM)", laptop.ram], ["Storage", laptop.storage],
    ["Display", laptop.display], ["Cooling system", laptop.cooling],
    ["Weight", laptop.weight], ["Performance note", laptop.benchmark]
  ];
  // Chairs, mics and accessories bring their own labelled specs; computers use the hardware list.
  const specs = (laptop.highlights
    ? [...laptop.highlights, ["Key feature", laptop.cooling], ["Weight", laptop.weight], ["Note", laptop.benchmark]] as [string, string][]
    : hardware).filter(([, value]) => !isNA(value));
  const defaultHighlights: [string, string][] = [["PROCESSOR", laptop.processor], ["GRAPHICS", laptop.graphics], ["MEMORY", laptop.ram], ["STORAGE", laptop.storage]];
  const computerHighlights = defaultHighlights.filter(([, value]) => !isNA(value));
  const highlights: [string, string][] = laptop.highlights
    ?? (computerHighlights.length ? computerHighlights
      : ([["KEY SPEC", laptop.display], ["FEATURE", laptop.cooling], ["WEIGHT", laptop.weight], ["NOTE", laptop.benchmark]] as [string, string][]).filter(([, value]) => !isNA(value)));
  const oldPrice = oldPriceOf(laptop.id, laptop.price);
  const percent = discountPercent(laptop.id, laptop.price);
  const related = allProducts.filter((item) => item.id !== laptop.id && item.category === laptop.category).slice(0, 3);
  const suggestions = related.length ? related : allProducts.filter((item) => item.id !== laptop.id).slice(0, 3);
  const saved = isWishlisted(laptop.id);

  return <main className="container detail-page">
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/</span><Link to={categoryHref(laptop.category)}>{sectionLabel(laptop.category)}</Link><span>/</span><strong>{laptop.name}</strong></nav>

    <section className="detail-layout">
      <div className="detail-visual">
        <div className="detail-image"><img src={laptop.image} alt={laptop.name} /></div>
        {photo ? (
          <span className="detail-image-caption">PHOTO: {photo.author} / <a href={photo.source} target="_blank" rel="noreferrer">WIKIMEDIA COMMONS</a> / <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></span>
        ) : (
          <span className="detail-image-caption">TECHZONE • PRODUCT SHOWCASE</span>
        )}
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{laptop.brand}</p>
        <span className="detail-category">{["Gaming", "Workstation", "Creator"].includes(laptop.category) ? laptop.category : categoryLabel(laptop.category)}</span>
        <h1>{laptop.name}</h1>
        {!laptop.sourceUrl && <div className="detail-rating"><span>★</span> {laptop.rating.toFixed(1)} <span className="rating-out-of">/ 5.0</span></div>}
        <p className="detail-description">{laptop.description}</p>
        <div className="detail-highlight-grid">
          {highlights.map(([label, value]) => <div key={label}><span>{label.toUpperCase()}</span><strong>{value}</strong></div>)}
        </div>
        <div className="detail-purchase">
          <div><span className="price-label">{oldPrice ? `SALE PRICE · SAVE ${percent}%` : "OUR PRICE"}</span><div className="detail-price">${laptop.price.toLocaleString("en-US")}{oldPrice && <s className="detail-old-price">${oldPrice.toLocaleString("en-US")}</s>}</div><p className="stock-status"><i /> In stock</p></div>
          <div className="detail-actions">
            <button className="button" onClick={() => addToCart(laptop)}>Add to cart</button>
            <button className={`button button-outline ${saved ? "is-saved" : ""}`} onClick={() => toggleWishlist(laptop.id)}>{saved ? "♥ Saved to wishlist" : "♡ Add to wishlist"}</button>
          </div>
        </div>
        <p className="detail-note">Secure checkout · Product information shown above</p>
      </div>
    </section>

    <section className="specification-section">
      <div className="section-heading"><div><p className="eyebrow">TECHNICAL DATA</p><h2>FULL SPECIFICATIONS</h2></div><span>{laptop.name}</span></div>
      <div className="spec-table">{specs.map(([label, value], index) => <div className="spec-row" key={`${label}-${index}`}><strong>{label}</strong><span>{value}</span></div>)}</div>
    </section>

    <section className="related-section">
      <div className="section-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2>YOU MAY ALSO LIKE</h2></div><Link to="/category/all">View all products ↗</Link></div>
      <div className="related-grid">{suggestions.map((item) => <article className="related-card" key={item.id}>
        <Link to={`/product/${item.id}`} className="related-image"><img src={item.image} alt={item.name} /></Link>
        <div className="related-info"><p className="eyebrow">{item.brand}</p><Link to={`/product/${item.id}`} className="related-name">{item.name}</Link><div className="related-bottom"><strong>${item.price.toLocaleString("en-US")}{oldPriceOf(item.id, item.price) && <s className="related-old-price">${oldPriceOf(item.id, item.price)!.toLocaleString("en-US")}</s>}</strong><Link to={`/product/${item.id}`}>View details →</Link></div></div>
      </article>)}</div>
    </section>
  </main>;
}

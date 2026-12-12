
import "../styles/LaptopCard.css";
import { Link } from "react-router-dom";
import type { Laptop } from "../types/Laptop";
import { useStore } from "../context/StoreContext";
import { isComputeCategory, isNA } from "../data/categories";
import { discountPercent, oldPriceOf } from "../data/offers";

export default function LaptopCard({ laptop }: { laptop: Laptop }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const compute = isComputeCategory(laptop.category);
  const oldPrice = oldPriceOf(laptop.id, laptop.price);
  const percent = discountPercent(laptop.id, laptop.price);

  const specs = laptop.highlights
    ? laptop.highlights.map(([, value]) => value)
    : [laptop.graphics, laptop.processor, laptop.display, laptop.ram].filter(
        (value) => !isNA(value)
      );

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${laptop.id}`}>
          <img src={laptop.image} alt={laptop.name} loading="lazy" />
        </Link>

        <span className="product-badge">{laptop.badge}</span>

        {oldPrice && (
          <span className="sale-tag">SALE -{percent}%</span>
        )}

        <button
          className={`heart-button ${
            isWishlisted(laptop.id) ? "active" : ""
          }`}
          onClick={() => toggleWishlist(laptop.id)}
          aria-label="Toggle wishlist"
        >
          {isWishlisted(laptop.id) ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-info">
        <p className="eyebrow">{laptop.brand}</p>

        <Link className="product-name" to={`/product/${laptop.id}`}>
          {laptop.name}
        </Link>

        <div className="rating">★ {laptop.rating}</div>

        <div className="spec-mini">
          {specs.map((value) => (
            <span key={value}>• {value}</span>
          ))}
        </div>

        {!isNA(laptop.benchmark) && (
          <div className="benchmark">{laptop.benchmark}</div>
        )}

        {!isNA(laptop.cooling) && (
          <p className="muted small">
            {compute ? "Cooling" : "Feature"}: {laptop.cooling}
          </p>
        )}

        {!isNA(laptop.weight) && (
          <p className="muted small">
            {compute ? "Chassis mass" : "Weight"}: {laptop.weight}
          </p>
        )}

        <div className="product-bottom">
          <div className="price-row">
            <strong>${laptop.price.toLocaleString("en-US")}</strong>

            {oldPrice && (
              <>
                <s className="old-price">
                  ${oldPrice.toLocaleString("en-US")}
                </s>

                <span className="save-pill">
                  Save ${(oldPrice - laptop.price).toLocaleString("en-US")}
                </span>
              </>
            )}
          </div>

          <Link to={`/product/${laptop.id}`}>
            View full specifications →
          </Link>
        </div>

        <button
          className="button add-button"
          onClick={() => addToCart(laptop)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}


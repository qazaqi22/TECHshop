export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-body">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.alt} />
          <span className={`product-badge ${product.badgeClass}`}>{product.badge}</span>
          <button className="wishlist-button" aria-label="Add to wishlist"><span className="material-symbols-outlined">favorite</span></button>
          <div className="image-overlay"><span>{product.imageSpec}</span><span>{product.imageMode}</span></div>
        </div>
        <div className="product-meta"><span>{product.brand}</span><i>•</i><span>{product.model}</span></div>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-specs">{product.specs.map((spec, index) => <span className={index === 1 || index === 3 ? 'spec-highlight' : ''} key={spec}>{spec}</span>)}</div>
      </div>
      <div className="product-card-footer">
        <div className="price-row">
          <div className="prices"><span>{product.oldPrice}</span><strong>{product.price}</strong></div>
          <button className="acquire-button"><span className="material-symbols-outlined">shopping_cart</span><span>Acquire</span></button>
        </div>
      </div>
    </article>
  );
}

import { useState } from "react";
import type { Laptop } from "../types/Laptop";

export default function ProductImage({ product, lazy = true }: { product: Laptop; lazy?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!product.image || failed) {
    return <span className="product-photo-unavailable">Photo unavailable<span>See the product source below</span></span>;
  }
  return <img className={product.sourceUrl ? "verified-product-photo" : undefined} src={product.image}
    alt={`${product.brand} ${product.name}`} loading={lazy ? "lazy" : "eager"} onError={() => setFailed(true)} />;
}

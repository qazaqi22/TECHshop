import { useState } from "react";
import type { Laptop } from "../types/Laptop";
import fixedPhotos from "../data/fixed-photos.json";
import fixedLocalImages from "../data/fixed-local-images.json";
import { assetUrl } from "../data/assets";

type Photo = { name: string; file: string; urls: string[]; page: string };
const fixes = fixedPhotos as Record<string, Photo>;
const localImages = fixedLocalImages as Record<string, string>;

function ImageWithFallback({ product, lazy, sources }: { product: Laptop; lazy: boolean; sources: string[] }) {
  const [index, setIndex] = useState(0);
  if (index >= sources.length) {
    return <span className="product-photo-unavailable">Photo unavailable<span>See the product source below</span></span>;
  }
  return <img className={product.sourceUrl ? "verified-product-photo" : undefined}
    src={sources[index]} alt={`${product.brand} ${product.name}`} loading={lazy ? "lazy" : "eager"}
    referrerPolicy="no-referrer" onError={() => setIndex(i => i + 1)} />;
}

export default function ProductImage({ product, lazy = true }: { product: Laptop; lazy?: boolean }) {
  const id = String(product.id);
  const fix = fixes[id];
  const sources = [...new Set([localImages[id], ...(fix?.urls ?? []), product.image].filter(Boolean).map(assetUrl))];
  return <ImageWithFallback key={`${id}:${sources.join('|')}`} product={product} lazy={lazy} sources={sources} />;
}

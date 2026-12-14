import type { Laptop } from "../types/Laptop";
import { companyOf, slugify } from "./brands";
import { searchTextOf } from "./categories";
import { discountPercent, oldPriceOf } from "./offers";

export interface CatalogFilterState {
  brand: string;
  price: string;
  sort: string;
  query: string;
}

export const FILTER_PARAMS = ["brand", "price", "sort", "q"];

export const PRICE_RANGES = [
  { slug: "under-100", label: "Under $100", min: 0, max: 100 },
  { slug: "100-299", label: "$100 to $299", min: 100, max: 300 },
  { slug: "300-699", label: "$300 to $699", min: 300, max: 700 },
  { slug: "700-plus", label: "$700 and above", min: 700, max: Infinity }
];

const savingOf = (product: Laptop) => (oldPriceOf(product.id, product.price) ?? product.price) - product.price;

const SORTERS: Record<string, { label: string; compare?: (a: Laptop, b: Laptop) => number }> = {
  featured: { label: "Featured" },
  discount: { label: "Biggest discount", compare: (a, b) => discountPercent(b.id, b.price) - discountPercent(a.id, a.price) },
  saving: { label: "Biggest saving", compare: (a, b) => savingOf(b) - savingOf(a) },
  "price-low": { label: "Price: low to high", compare: (a, b) => a.price - b.price },
  "price-high": { label: "Price: high to low", compare: (a, b) => b.price - a.price },
  rating: { label: "Top rated", compare: (a, b) => b.rating - a.rating }
};

export const sortLabel = (value: string) => SORTERS[value]?.label ?? value;

export function readCatalogFilters(params: URLSearchParams): CatalogFilterState {
  return {
    brand: params.get("brand") ?? "",
    price: params.get("price") ?? "",
    sort: params.get("sort") ?? "",
    query: params.get("q") ?? ""
  };
}

export const hasActiveFilters = (filters: CatalogFilterState) => Boolean(filters.brand || filters.price || filters.query.trim());

export function brandOptions(products: Laptop[]): { slug: string; name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    const name = companyOf(product.brand);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ slug: slugify(name), name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function applyCatalogFilters(products: Laptop[], filters: CatalogFilterState, sortValues: string[]): Laptop[] {
  const range = PRICE_RANGES.find((option) => option.slug === filters.price);
  const query = filters.query.trim().toLowerCase();
  const list = products.filter((product) =>
    (!filters.brand || slugify(companyOf(product.brand)) === filters.brand) &&
    (!range || (product.price >= range.min && product.price < range.max)) &&
    (!query || searchTextOf(product).includes(query))
  );
  const sort = sortValues.includes(filters.sort) ? filters.sort : sortValues[0];
  const compare = SORTERS[sort]?.compare;
  return compare ? [...list].sort(compare) : list;
}

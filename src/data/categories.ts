import type { Laptop } from "../types/Laptop";

// Shared helpers for category pages, labels and links.

const LAPTOP_CATEGORIES = ["gaming", "workstation", "creator"];
const COMPUTE_CATEGORIES = [...LAPTOP_CATEGORIES, "desktops", "consoles"];

export const isNA = (value?: string) => !value || value.trim().toUpperCase() === "N/A";

/** Products that use "Cooling" / "Chassis mass" labels. Everything else uses "Feature" / "Weight". */
export const isComputeCategory = (category: string) => COMPUTE_CATEGORIES.includes(category.toLowerCase());

/** Specific label for a product's category (used on brand pages and product chips). */
export function categoryLabel(category: string): string {
  const c = category.toLowerCase();
  if (LAPTOP_CATEGORIES.includes(c)) return "Laptops";
  const labels: Record<string, string> = {
    desktops: "Desktops", monitors: "Monitors", keyboards: "Keyboards", mics: "Mics",
    audio: "Audio", chairs: "Gaming Chairs", accessories: "Gaming Accessories", consoles: "Consoles"
  };
  return labels[c] ?? category;
}

/** Label of the store page a product belongs to (used in the breadcrumb). */
export function sectionLabel(category: string): string {
  const c = category.toLowerCase();
  return c === "keyboards" || c === "mics" ? "Keyboards & Mics" : categoryLabel(category);
}

/** Link to the store page a product belongs to. */
export function categoryHref(category: string): string {
  const c = category.toLowerCase();
  if (LAPTOP_CATEGORIES.includes(c)) return "/category/laptops";
  if (c === "keyboards" || c === "mics") return "/category/keyboards-mics";
  if (c === "chairs") return "/category/gaming-chairs";
  if (c === "accessories") return "/category/gaming-accessories";
  return `/category/${encodeURIComponent(c)}`;
}

export const sectionProductIds: Record<string, number[]> = {
  "gaming-accessories": [822, 801, 821, 817, 702, 704, 808, 823, 824, 809],
  consoles: [505, 502, 506, 503, 508, 504, 805, 806, 818, 819],
  offers: [505, 508, 503, 504, 818, 817, 805, 821, 808, 702]
};

export const inSection = (key: string, product: Laptop) => sectionProductIds[key]?.includes(product.id) ?? false;

export function accessoryTypeOf(product: Laptop): string | undefined {
  const c = product.category.toLowerCase();
  if (c === "accessories") return product.sub || undefined;
  return c === "mics" ? "Streaming" : undefined;
}

const CONSOLE_PLATFORMS: Record<string, string> = { SONY: "PlayStation", MICROSOFT: "Xbox", NINTENDO: "Nintendo" };

export function platformOf(product: Laptop): string | undefined {
  if (product.platform) return product.platform;
  if (product.category.toLowerCase() !== "consoles") return undefined;
  return CONSOLE_PLATFORMS[product.brand.trim().split(/\s+/)[0].toUpperCase()];
}

export function consoleTypeOf(product: Laptop): string | undefined {
  if (!platformOf(product)) return undefined;
  return product.category.toLowerCase() === "consoles" ? "Consoles" : "Controllers";
}

export const searchTextOf = (product: Laptop) =>
  [product.name, product.brand, product.processor, product.graphics, product.sub, platformOf(product), categoryLabel(product.category)]
    .filter(Boolean).join(" ").toLowerCase();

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

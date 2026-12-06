import type { Laptop } from "../types/Laptop";
import { categoryLabel } from "./categories";

// A product's `brand` text can be a product line ("ASUS ROG", "ASUS ZEPHYRUS"...).
// The brands page groups by the company, which is the first word of that text.
const DISPLAY_NAMES: Record<string, string> = {
  ASUS: "ASUS", MSI: "MSI", HP: "HP", LG: "LG", NZXT: "NZXT", ORIGIN: "Origin PC",
  DXRACER: "DXRacer", ANDASEAT: "AndaSeat", HYPERX: "HyperX", STEELSERIES: "SteelSeries",
  NOBLECHAIRS: "Noblechairs"
};
const titleCase = (word: string) => word.charAt(0) + word.slice(1).toLowerCase();

export function companyOf(brand: string): string {
  const first = brand.trim().split(/\s+/)[0].toUpperCase();
  return DISPLAY_NAMES[first] ?? titleCase(first);
}

export const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export interface Company {
  name: string;
  slug: string;
  products: Laptop[];
  categories: string[];
}

export function getCompanies(products: Laptop[]): Company[] {
  const map = new Map<string, Company>();
  for (const product of products) {
    const name = companyOf(product.brand);
    if (!map.has(name)) map.set(name, { name, slug: slugify(name), products: [], categories: [] });
    const company = map.get(name)!;
    company.products.push(product);
    const label = categoryLabel(product.category);
    if (!company.categories.includes(label)) company.categories.push(label);
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

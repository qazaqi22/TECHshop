import type { Laptop } from "../types/Laptop";

// Gaming chairs, microphones and gaming accessories.
// Gaming chairs use local WebP product photos; other gear retains its existing SVG illustrations.
export const gear = (
  id: number, category: string, sub: string, brand: string, name: string, price: number, rating: number,
  file: string, badge: string, highlights: [string, string][], feature: string, weight: string,
  description: string, note: string
): Laptop => ({
  id, category, sub, brand, name, price, rating,
  image: `/images/gear/${file}.${category === "chairs" ? "webp" : "svg"}`, badge, highlights,
  processor: "N/A", graphics: "N/A", ram: "N/A", storage: "N/A", display: "N/A",
  cooling: feature, weight, description, benchmark: note
});


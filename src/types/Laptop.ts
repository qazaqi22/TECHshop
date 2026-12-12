export interface Laptop {
  id: number;
  brand: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  image: string;
  badge: string;
  processor: string;
  graphics: string;
  ram: string;
  storage: string;
  display: string;
  cooling: string;
  weight: string;
  description: string;
  benchmark: string;
  sourceUrl?: string; // retailer reference for checked listings
  // Optional: used by non-computer products (chairs, mics, accessories)
  sub?: string;                      // sub-type used for filter tabs, e.g. "Mice"
  highlights?: [string, string][];   // custom label/value specs shown on the card and product page
}

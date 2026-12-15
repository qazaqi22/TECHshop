import type { Laptop } from "../types/Laptop";

export const makeProduct = (
  id: number, category: string, brand: string, name: string, price: number,
  image: string, badge: string, processor: string, graphics: string,
  ram: string, storage: string, display: string, cooling: string,
  weight: string, description: string, benchmark: string
): Laptop => ({
  id, category, brand, name, price, image, badge, processor, graphics, ram,
  storage, display, cooling, weight, description, benchmark, rating: 4.7
});


import type { Laptop } from "../types/Laptop";
import LaptopCard from "./LaptopCard";

export default function LaptopGrid({ laptops }: { laptops: Laptop[] }) {
  return (
    <div className="product-grid">
      {laptops.map((laptop) => (
        <LaptopCard
          key={laptop.id}
          laptop={laptop}
        />
      ))}
    </div>
  );
}

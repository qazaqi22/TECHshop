import CategoryPage, { tab } from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category.toLowerCase() === "monitors";
const tabs = [tab("All", () => true), tab("Full HD", p => p.display.includes("1920")), tab("QHD", p => p.display.includes("2560")), tab("4K & above", p => p.display.includes("3840") || p.display.includes("5120")), tab("Ultrawide", p => p.display.includes("3440") || p.display.includes("5120"))];

export default function Monitors() {
  return <CategoryPage
    category="monitors"
    title="MONITORS"
    description="Compare gaming, ultrawide and everyday displays by size, resolution and refresh rate."
    belongsTo={belongsTo}
    tabs={tabs}
  />;
}

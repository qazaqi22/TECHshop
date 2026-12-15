import CategoryPage, { tab } from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => ["keyboards", "mics"].includes(product.category);
const tabs = [
  tab("All", () => true),
  tab("Keyboards", p => p.category === "keyboards"),
  tab("Mics", p => p.category === "mics")
];

export default function KeyboardsMics() {
  return <CategoryPage
    category="keyboards-mics"
    title="KEYBOARDS & MICS"
    description="Mechanical, wireless and gaming keyboards, plus USB and studio microphones for gaming, streaming and calls."
    belongsTo={belongsTo}
    tabs={tabs}
  />;
}

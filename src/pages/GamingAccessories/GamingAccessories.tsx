import CategoryPage, { tab } from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category === "accessories";
const tabs = [
  tab("All", () => true),
  ...["Mice", "Mouse pads", "Controllers", "Streaming", "Desk gear"].map(label => tab(label, p => p.sub === label))
];

export default function GamingAccessories() {
  return <CategoryPage
    category="gaming-accessories"
    title="GAMING ACCESSORIES"
    description="Mice, mouse pads, controllers and streaming gear to complete your setup."
    belongsTo={belongsTo}
    tabs={tabs}
  />;
}

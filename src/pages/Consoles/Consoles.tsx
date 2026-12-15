import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category.toLowerCase() === "consoles";

export default function Consoles() {
  return <CategoryPage
    category="consoles"
    title="GAMING CONSOLES"
    description="Explore the latest console experiences for home and on the go."
    belongsTo={belongsTo}
  />;
}

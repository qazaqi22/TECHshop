import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category.toLowerCase() === "desktops";

export default function Desktops() {
  return <CategoryPage
    category="desktops"
    title="DESKTOP PCS"
    description="Powerful desktop systems built for gaming, productivity and creative work."
    belongsTo={belongsTo}
  />;
}

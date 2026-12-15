import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => ["Gaming", "Workstation", "Creator"].includes(product.category);

export default function Laptops() {
  return <CategoryPage
    category="laptops"
    title="LAPTOPS"
    description="Portable performance for gaming, creativity, study and work."
    belongsTo={belongsTo}
  />;
}

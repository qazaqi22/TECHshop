import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category === "chairs";

export default function GamingChairs() {
  return <CategoryPage
    category="gaming-chairs"
    title="GAMING CHAIRS"
    description="Comfortable, adjustable chairs built for long gaming and work sessions."
    belongsTo={belongsTo}
  />;
}

import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";

const belongsTo = (product: Laptop) => product.category.toLowerCase() === "audio";

export default function Audio() {
  return <CategoryPage
    category="audio"
    title="AUDIO"
    description="Headphones and gaming headsets for immersive sound every day."
    belongsTo={belongsTo}
  />;
}

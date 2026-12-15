import CategoryPage from "../../components/CategoryPage";
import type { Laptop } from "../../types/Laptop";
import { oldPriceOf } from "./offerPrices";

const belongsTo = (product: Laptop) => oldPriceOf(product.id, product.price) !== undefined;

export default function Offers() {
  return <CategoryPage
    category="offers"
    title="SPECIAL OFFERS"
    description="Every product here is on sale right now. Prices are already reduced."
    belongsTo={belongsTo}
  />;
}

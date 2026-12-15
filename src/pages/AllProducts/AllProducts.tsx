import CategoryPage from "../../components/CategoryPage";

const belongsTo = () => true;

export default function AllProducts() {
  return <CategoryPage
    category="all"
    title="ALL PRODUCTS"
    description="Explore the full TECHZone hardware collection."
    belongsTo={belongsTo}
  />;
}

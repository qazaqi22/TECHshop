import { useParams } from "react-router-dom";
import CategoryPage from "./CategoryPage";
import type { Laptop } from "../types/Laptop";
import Laptops from "../pages/Laptops/Laptops";
import Desktops from "../pages/Desktops/Desktops";
import Monitors from "../pages/Monitors/Monitors";
import KeyboardsMics from "../pages/KeyboardsMics/KeyboardsMics";
import Audio from "../pages/Audio/Audio";
import GamingChairs from "../pages/GamingChairs/GamingChairs";
import GamingAccessories from "../pages/GamingAccessories/GamingAccessories";
import Consoles from "../pages/Consoles/Consoles";
import Offers from "../pages/Offers/Offers";
import AllProducts from "../pages/AllProducts/AllProducts";

const pages = {
  "laptops": Laptops,
  "desktops": Desktops,
  "monitors": Monitors,
  "keyboards-mics": KeyboardsMics,
  "audio": Audio,
  "gaming-chairs": GamingChairs,
  "gaming-accessories": GamingAccessories,
  "consoles": Consoles,
  "offers": Offers,
  "all": AllProducts,
};

export default function CategoryRouter() {
  const { category = "laptops" } = useParams();
  const key = category.toLowerCase();
  const Page = Object.prototype.hasOwnProperty.call(pages, key) ? pages[key as keyof typeof pages] : undefined;
  if (Page) return <Page />;
  return <CategoryPage
    category={key}
    title={key.toUpperCase()}
    description="Explore our product collection."
    belongsTo={(product: Laptop) => product.category.toLowerCase() === key}
  />;
}

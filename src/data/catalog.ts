import type { Laptop } from "../types/Laptop";
import { laptops } from "../pages/Laptops/laptopProducts";
import { desktopProducts } from "../pages/Desktops/desktopProducts";
import { monitorProducts } from "../pages/Monitors/monitorProducts";
import { keyboardProducts } from "../pages/KeyboardsMics/keyboardProducts";
import { audioProducts } from "../pages/Audio/audioProducts";
import { consoleProducts } from "../pages/Consoles/consoleProducts";
import { chairProducts } from "../pages/GamingChairs/chairProducts";
import { micProducts } from "../pages/KeyboardsMics/micProducts";
import { accessoryProducts } from "../pages/GamingAccessories/accessoryProducts";
import { updateVerifiedGear } from "./verifiedGear";

// Shared catalogue: retain the original product order and all pricing/photo overrides.
export const otherProducts: Laptop[] = [
  ...desktopProducts, ...monitorProducts, ...keyboardProducts, ...audioProducts, ...consoleProducts
];
export const gearProducts: Laptop[] = [...chairProducts, ...micProducts, ...accessoryProducts];
export const allProducts: Laptop[] = [...laptops, ...otherProducts, ...gearProducts.map(updateVerifiedGear)];

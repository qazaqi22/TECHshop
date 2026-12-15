import type { Laptop } from "../../types/Laptop";
import { makeProduct } from "../../data/makeProduct";

export const consoleProducts: Laptop[] = [
  makeProduct(501,"consoles","SONY","PLAYSTATION 5 SLIM",499,"https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=85","CONSOLE FAVORITE","Custom AMD Zen 2","AMD RDNA 2","16GB GDDR6","1TB SSD","4K · Up to 120fps","Custom cooling","3.2 kg","A slim current-generation console for immersive gaming and entertainment.","Fast SSD loading"),
  makeProduct(502,"consoles","MICROSOFT","XBOX SERIES X 1TB",499,"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=85","4K GAMING","Custom AMD Zen 2","AMD RDNA 2","16GB GDDR6","1TB SSD","4K · Up to 120fps","Vapor chamber cooling","4.4 kg","A powerful console designed for high-resolution gaming and a broad game library.","Quick Resume support"),
  makeProduct(503,"consoles","NINTENDO","SWITCH OLED MODEL",349,"https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=1200&q=85","PLAY ANYWHERE","NVIDIA Custom Tegra","Integrated NVIDIA GPU","4GB","64GB internal","7-inch OLED · Handheld","Portable cooling","420 g","A versatile hybrid console with a vivid OLED screen for home or portable play.","Handheld and TV modes"),
  makeProduct(504,"consoles","MICROSOFT","XBOX SERIES S 1TB",349,"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=85","COMPACT CONSOLE","Custom AMD Zen 2","AMD RDNA 2","10GB GDDR6","1TB SSD","1440p · Up to 120fps","Compact thermal design","1.9 kg","A compact digital console offering quick loading and smooth next-generation gaming.","Quick Resume support")
];

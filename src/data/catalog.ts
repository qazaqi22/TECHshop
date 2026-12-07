import type { Laptop } from "../types/Laptop";
import { laptops } from "./laptops";
import { gearProducts } from "./gear";

// Additional store inventory. The same reusable product model powers every category.
const makeProduct = (
  id: number, category: string, brand: string, name: string, price: number,
  image: string, badge: string, processor: string, graphics: string,
  ram: string, storage: string, display: string, cooling: string,
  weight: string, description: string, benchmark: string
): Laptop => ({
  id, category, brand, name, price, image, badge, processor, graphics, ram,
  storage, display, cooling, weight, description, benchmark, rating: 4.7
});

export const otherProducts: Laptop[] = [
  // Desktops
  makeProduct(101,"desktops","ORIGIN PC","CHRONOS V3 GAMING DESKTOP",2499,"https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1200&q=85","HIGH PERFORMANCE","Intel Core i7-14700K","NVIDIA RTX 4070 SUPER","32GB DDR5","2TB NVMe SSD","Compact tower · 4K ready","Liquid CPU cooling","12.5 kg","A compact gaming desktop built for smooth gameplay, streaming and demanding everyday work.","Excellent 1440p gaming"),
  makeProduct(102,"desktops","NZXT","PLAYER: TWO PRIME",2899,"https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=85","CREATOR EDITION","AMD Ryzen 7 7800X3D","NVIDIA RTX 4080 SUPER","32GB DDR5","2TB NVMe SSD","High-airflow mid tower","Kraken liquid cooling","13 kg","A powerful prebuilt system for gaming, content creation and multitasking.","High-end gaming performance"),
  makeProduct(103,"desktops","CORSAIR","ONE i500 COMPACT PC",3199,"https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85","SMALL FORM FACTOR","Intel Core i9-14900K","NVIDIA RTX 4080","64GB DDR5","2TB NVMe SSD","Compact premium chassis","Liquid-cooled design","7.5 kg","A space-saving desktop combining workstation-class power with a refined compact design.","Designed for demanding creative apps"),
  makeProduct(104,"desktops","HP OMEN","OMEN 45L GAMING DESKTOP",2199,"https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=85","GAMING READY","Intel Core i7-14700F","NVIDIA RTX 4070 Ti","32GB DDR5","1TB NVMe SSD","45L tower · 4K output","Cryo Chamber cooling","18 kg","A versatile gaming tower with room for upgrades and a powerful graphics platform.","Smooth high-refresh gaming"),
  // Monitors
  makeProduct(201,"monitors","SAMSUNG","ODYSSEY OLED G8 34-INCH",899,"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85","OLED ULTRAWIDE","N/A","N/A","N/A","N/A","34-inch QD-OLED · 175Hz · UWQHD","Adaptive sync","6.1 kg","An immersive curved OLED display with rich contrast and fluid motion for gaming and work.","175Hz refresh rate"),
  makeProduct(202,"monitors","LG ULTRAGEAR","27GR95QE OLED GAMING",699,"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85","240HZ OLED","N/A","N/A","N/A","N/A","27-inch OLED · QHD · 240Hz","Adaptive sync","6.2 kg","A fast OLED gaming monitor with deep blacks and responsive motion clarity.","240Hz refresh rate"),
  makeProduct(203,"monitors","ASUS ROG","SWIFT PG32UCDM 4K OLED",1299,"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=85","4K OLED","N/A","N/A","N/A","N/A","32-inch 4K QD-OLED · 240Hz","Advanced thermal design","8.1 kg","A premium 4K OLED monitor for detailed visuals, competitive gaming and creative workflows.","4K at 240Hz"),
  makeProduct(204,"monitors","DELL","ALIENWARE AW2725DF",799,"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=85","QHD FAST OLED","N/A","N/A","N/A","N/A","27-inch QD-OLED · QHD · 360Hz","Adaptive sync","6.7 kg","A high-refresh QD-OLED display built for fast-paced competitive games.","360Hz refresh rate"),
  // Keyboards
  makeProduct(301,"keyboards","KEYCHRON","Q1 MAX WIRELESS",199,"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85","WIRELESS MECHANICAL","N/A","N/A","N/A","N/A","75% layout · Hot-swappable","Gasket mount","1.8 kg","A customizable mechanical keyboard with wireless connectivity and a compact layout.","Tri-mode wireless connectivity"),
  makeProduct(302,"keyboards","LOGITECH G","G PRO X TKL LIGHTSPEED",179,"https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85","ESPORTS READY","N/A","N/A","N/A","N/A","Tenkeyless · RGB · Mechanical","Low-latency wireless","1.1 kg","A tournament-focused keyboard designed for responsive control and a compact desk setup.","LIGHTSPEED wireless"),
  makeProduct(303,"keyboards","RAZER","BLACKWIDOW V4 PRO",229,"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85","RGB CONTROL","N/A","N/A","N/A","N/A","Full-size · Mechanical · RGB","Ergonomic wrist rest","1.6 kg","A feature-rich mechanical keyboard with programmable controls and immersive lighting.","Programmable command dial"),
  makeProduct(304,"keyboards","ASUS ROG","AZOTH EXTREME",499,"https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85","PREMIUM CUSTOM","N/A","N/A","N/A","N/A","75% · OLED display · Hot-swap","Gasket mount","2.2 kg","A premium enthusiast keyboard with customization options and an integrated display.","Customizable typing experience"),
  // Audio
  makeProduct(401,"audio","SONY","WH-1000XM5 WIRELESS",349,"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85","NOISE CANCELLING","N/A","N/A","N/A","N/A","Over-ear · Bluetooth · Hi-Res","Active noise cancellation","250 g","Comfortable wireless headphones with adaptive noise cancellation for travel and everyday listening.","Up to 30-hour battery life"),
  makeProduct(402,"audio","BOSE","QUIETCOMFORT ULTRA",429,"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85","IMMERSIVE AUDIO","N/A","N/A","N/A","N/A","Over-ear · Spatial audio","Active noise cancellation","250 g","Premium headphones with immersive listening modes and adjustable noise cancellation.","Immersive audio modes"),
  makeProduct(403,"audio","HYPERX","CLOUD III WIRELESS",169,"https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=85","GAMING HEADSET","N/A","N/A","N/A","N/A","Over-ear · 2.4GHz wireless","Memory foam ear cushions","330 g","A comfortable wireless gaming headset with clear communication and long battery life.","Up to 120-hour battery life"),
  makeProduct(404,"audio","STEELSERIES","ARCTIS NOVA PRO WIRELESS",349,"https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=1200&q=85","MULTI-SYSTEM AUDIO","N/A","N/A","N/A","N/A","Wireless · Multi-system support","Active noise cancellation","338 g","A versatile gaming audio system with swappable batteries and multi-device connectivity.","Hot-swap battery system"),
  // Consoles
  makeProduct(501,"consoles","SONY","PLAYSTATION 5 SLIM",499,"https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=85","CONSOLE FAVORITE","Custom AMD Zen 2","AMD RDNA 2","16GB GDDR6","1TB SSD","4K · Up to 120fps","Custom cooling","3.2 kg","A slim current-generation console for immersive gaming and entertainment.","Fast SSD loading"),
  makeProduct(502,"consoles","MICROSOFT","XBOX SERIES X 1TB",499,"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=85","4K GAMING","Custom AMD Zen 2","AMD RDNA 2","16GB GDDR6","1TB SSD","4K · Up to 120fps","Vapor chamber cooling","4.4 kg","A powerful console designed for high-resolution gaming and a broad game library.","Quick Resume support"),
  makeProduct(503,"consoles","NINTENDO","SWITCH OLED MODEL",349,"https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?auto=format&fit=crop&w=1200&q=85","PLAY ANYWHERE","NVIDIA Custom Tegra","Integrated NVIDIA GPU","4GB","64GB internal","7-inch OLED · Handheld","Portable cooling","420 g","A versatile hybrid console with a vivid OLED screen for home or portable play.","Handheld and TV modes"),
  makeProduct(504,"consoles","MICROSOFT","XBOX SERIES S 1TB",349,"https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=1200&q=85","COMPACT CONSOLE","Custom AMD Zen 2","AMD RDNA 2","10GB GDDR6","1TB SSD","1440p · Up to 120fps","Compact thermal design","1.9 kg","A compact digital console offering quick loading and smooth next-generation gaming.","Quick Resume support")
];

export const allProducts: Laptop[] = [...laptops, ...otherProducts, ...gearProducts];

import type { Laptop } from "../../types/Laptop";
import { gear } from "../../data/gear";

export const chairProducts: Laptop[] = [
  gear(601, "chairs", "", "SECRETLAB", "TITAN EVO", 549, 4.9, "secretlab-titan-evo", "BEST SELLER",
    [["Upholstery", "NEO Hybrid Leatherette"], ["Armrests", "4D, magnetic pads"], ["Recline", "Up to 165°"], ["Lumbar", "Built-in adjustable support"]],
    "Cold-cure foam padding", "N/A",
    "A premium gaming chair built for long sessions, with adjustable lumbar support and a wide recline range.", "Adjustable lumbar and recline"),
  gear(602, "chairs", "", "RAZER", "ISKUR V2", 499, 4.7, "razer-iskur-v2", "ERGONOMIC DESIGN",
    [["Upholstery", "Multi-layered synthetic leather"], ["Armrests", "4D adjustable"], ["Recline", "Wide recline range"], ["Lumbar", "Adaptive lumbar support"]],
    "Built-in lumbar curve", "N/A",
    "An ergonomic gaming chair with a built-in lumbar curve and fully adjustable armrests.", "Ergonomic support for long sessions"),
  gear(603, "chairs", "", "CORSAIR", "T3 RUSH", 349, 4.6, "corsair-t3-rush", "SOFT FABRIC",
    [["Upholstery", "Breathable soft fabric"], ["Armrests", "4D adjustable"], ["Recline", "Adjustable backrest"], ["Lumbar", "Memory foam pillows"]],
    "Racing-style design", "N/A",
    "A comfortable fabric gaming chair with memory foam pillows and a racing-inspired look.", "Breathable fabric, stays cooler"),
  gear(604, "chairs", "", "NOBLECHAIRS", "HERO", 499, 4.8, "noblechairs-hero", "PREMIUM COMFORT",
    [["Upholstery", "Premium PU leather"], ["Armrests", "4D adjustable"], ["Recline", "Tilt and recline"], ["Lumbar", "Adjustable lumbar support"]],
    "Cold foam padding", "N/A",
    "A sturdy, premium-feeling gaming chair with a supportive seat and plenty of adjustment.", "Firm, supportive seat"),
  gear(605, "chairs", "", "ANDASEAT", "KAISER 3", 459, 4.6, "andaseat-kaiser-3", "LARGE FRAME",
    [["Upholstery", "Premium PVC leather"], ["Armrests", "4D adjustable"], ["Recline", "Wide recline range"], ["Lumbar", "Magnetic lumbar pillow"]],
    "Wide, roomy seat", "N/A",
    "A roomy gaming chair with a wide seat and magnetic cushions, made for bigger builds.", "Extra-wide seat"),
  gear(606, "chairs", "", "DXRACER", "CRAFT", 389, 4.5, "dxracer-craft", "RACING STYLE",
    [["Upholstery", "PU leather"], ["Armrests", "4D adjustable"], ["Recline", "Adjustable backrest"], ["Lumbar", "Lumbar and neck cushions"]],
    "Racing-style bucket seat", "N/A",
    "A classic racing-style gaming chair with lumbar and neck cushions included.", "Includes lumbar and neck cushions"),
];

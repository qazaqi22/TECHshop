import type { Laptop } from "../../types/Laptop";

export const laptops: Laptop[] = [
  {
    id: 1, brand: "ASUS REPUBLIC OF GAMERS", name: "ROG STRIX SCAR 18",
    category: "Gaming", price: 3699, rating: 4.9,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=85",
    badge: "EXTREME PERFORMANCE", processor: "Intel Core i9-14900HX",
    graphics: "NVIDIA RTX 4090 175W", ram: "64GB DDR5", storage: "2TB NVMe SSD",
    display: "18-inch QHD 240Hz Nebula HDR", cooling: "Conductonaut liquid metal",
    weight: "3.10 kg", description: "A high-performance gaming laptop built for demanding games, creative work and intensive multitasking.",
    benchmark: "Cyberpunk 2077 (Path Tracing): 114 FPS"
  },
  {
    id: 2, brand: "RAZER BLADE ENGINEERING", name: "RAZER BLADE 16",
    category: "Gaming", price: 3299, rating: 4.8,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=85",
    badge: "DUAL-MODE PANEL", processor: "Intel Core i9-14900HX",
    graphics: "NVIDIA RTX 4080 175W", ram: "32GB DDR5", storage: "1TB NVMe SSD",
    display: "16-inch FHD 240Hz / 4K 120Hz", cooling: "Patented vapor chamber",
    weight: "2.45 kg", description: "A premium thin-and-light gaming machine with a vivid display and powerful graphics.",
    benchmark: "Cyberpunk 2077 (Ultra): 98 FPS"
  },
  {
    id: 3, brand: "LENOVO LEGION ELITE", name: "LEGION PRO 7I (GEN 9)",
    category: "Gaming", price: 2599, rating: 4.9,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=85",
    badge: "ULTIMATE AI", processor: "Intel Core i9-14900HX",
    graphics: "NVIDIA RTX 4090 175W", ram: "32GB DDR5", storage: "1TB NVMe SSD",
    display: "16-inch 240Hz WQXGA", cooling: "Legion ColdFront",
    weight: "2.82 kg", description: "A balanced gaming laptop with a fast high-resolution display and advanced thermal design.",
    benchmark: "Cyberpunk 2077 (Ultra): 102 FPS"
  },
  {
    id: 4, brand: "MSI TITAN SERIES", name: "TITAN 18 HX",
    category: "Workstation", price: 4299, rating: 4.8,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85",
    badge: "DESKTOP-CLASS POWER", processor: "Intel Core i9 HX",
    graphics: "NVIDIA RTX 4090", ram: "64GB DDR5", storage: "4TB NVMe SSD",
    display: "18-inch UHD+ Mini LED", cooling: "Vapor chamber with quad fans",
    weight: "3.60 kg", description: "A desktop replacement designed for demanding workloads, rendering and high-end gaming.",
    benchmark: "Creator workload: High performance"
  },
  {
    id: 5, brand: "ASUS ZEPHYRUS", name: "ZEPHYRUS G16 OLED",
    category: "Creator", price: 2199, rating: 4.7,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85",
    badge: "THIN & LIGHT", processor: "Intel Core Ultra 9",
    graphics: "NVIDIA RTX 4070", ram: "32GB LPDDR5X", storage: "1TB NVMe SSD",
    display: "16-inch OLED 240Hz", cooling: "Tri-fan cooling system",
    weight: "1.85 kg", description: "A portable performance laptop for creators, students and gamers who value mobility.",
    benchmark: "Creator applications: Excellent"
  },
  {
    id: 6, brand: "ACER PREDATOR", name: "PREDATOR HELIOS 16",
    category: "Gaming", price: 1899, rating: 4.6,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=85",
    badge: "HIGH REFRESH RATE", processor: "Intel Core i7 HX",
    graphics: "NVIDIA RTX 4070", ram: "16GB DDR5", storage: "1TB NVMe SSD",
    display: "16-inch QHD 240Hz", cooling: "AeroBlade 3D fans",
    weight: "2.60 kg", description: "A capable gaming laptop with a high refresh rate display and strong everyday performance.",
    benchmark: "Competitive gaming: Smooth"
  }
];
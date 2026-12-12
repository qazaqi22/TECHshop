import type { Laptop } from "../types/Laptop";
import imagePaths from "./verified-images.json";

const references: Record<number, { name: string; price: number; sourceUrl: string }> = {
  "801": {
    "name": "PRO X SUPERLIGHT 2 (White)",
    "price": 129.99,
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1785647-REG/logitech_910_006636_pro_x_superlight_2.html"
  },
  "802": {
    "name": "DeathAdder V3 Pro (Black)",
    "price": 79.99,
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1851352-REG/razer_rz01_04630100_r3u1_deathadder_v3_pro_ergonomic.html"
  },
  "703": {
    "name": "MV7+ (Black)",
    "price": 255,
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1808586-REG/shure_mv7_k_podcast_microphone.html"
  },
  "807": {
    "name": "Stream Deck MK.2 (Black)",
    "price": 119.99,
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1709816-REG/elgato_10gba9901_stream_deck_mk_2_black.html"
  }
};

export function updateVerifiedGear(product: Laptop): Laptop {
  const reference = references[product.id];
  if (!reference) return product;
  return { ...product, ...reference, image: (imagePaths as Record<string, string>)[String(product.id)] || "", rating: 0 };
}

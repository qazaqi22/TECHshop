import type { Laptop } from "../../types/Laptop";
import { makeProduct } from "../../data/makeProduct";

export const audioProducts: Laptop[] = [
  makeProduct(401,"audio","SONY","WH-1000XM5 WIRELESS",349,"/images/gear/audio1.avif","NOISE CANCELLING","N/A","N/A","N/A","N/A","Over-ear · Bluetooth · Hi-Res","Active noise cancellation","250 g","Comfortable wireless headphones with adaptive noise cancellation for travel and everyday listening.","Up to 30-hour battery life"),
  makeProduct(402,"audio","BOSE","QUIETCOMFORT ULTRA",429,"/images/gear/audio2.jpg","IMMERSIVE AUDIO","N/A","N/A","N/A","N/A","Over-ear · Spatial audio","Active noise cancellation","250 g","Premium headphones with immersive listening modes and adjustable noise cancellation.","Immersive audio modes"),
  makeProduct(403,"audio","HYPERX","CLOUD III WIRELESS",169,"/images/gear/audio3.webp","GAMING HEADSET","N/A","N/A","N/A","N/A","Over-ear · 2.4GHz wireless","Memory foam ear cushions","330 g","A comfortable wireless gaming headset with clear communication and long battery life.","Up to 120-hour battery life"),
  makeProduct(404,"audio","STEELSERIES","ARCTIS NOVA PRO WIRELESS",349,"/images/gear/audio4.webp","MULTI-SYSTEM AUDIO","N/A","N/A","N/A","N/A","Wireless · Multi-system support","Active noise cancellation","338 g","A versatile gaming audio system with swappable batteries and multi-device connectivity.","Hot-swap battery system"),
];

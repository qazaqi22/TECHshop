import type { Laptop } from "../../types/Laptop";
import { makeProduct } from "../../data/makeProduct";

export const keyboardProducts: Laptop[] = [
  makeProduct(301,"keyboards","KEYCHRON","Q1 MAX WIRELESS",199,"/images/gear/kay1.jpg","WIRELESS MECHANICAL","N/A","N/A","N/A","N/A","75% layout · Hot-swappable","Gasket mount","1.8 kg","A customizable mechanical keyboard with wireless connectivity and a compact layout.","Tri-mode wireless connectivity"),
  makeProduct(302,"keyboards","LOGITECH G","G PRO X TKL LIGHTSPEED",179,"/images/gear/kay2.jpg","ESPORTS READY","N/A","N/A","N/A","N/A","Tenkeyless · RGB · Mechanical","Low-latency wireless","1.1 kg","A tournament-focused keyboard designed for responsive control and a compact desk setup.","LIGHTSPEED wireless"),
  makeProduct(303,"keyboards","RAZER","BLACKWIDOW V4 PRO",229,"/images/gear/kay3.jpg","RGB CONTROL","N/A","N/A","N/A","N/A","Full-size · Mechanical · RGB","Ergonomic wrist rest","1.6 kg","A feature-rich mechanical keyboard with programmable controls and immersive lighting.","Programmable command dial"),
  makeProduct(304,"keyboards","ASUS ROG","AZOTH EXTREME",499,"/images/gear/kay4.jpg","PREMIUM CUSTOM","N/A","N/A","N/A","N/A","75% · OLED display · Hot-swap","Gasket mount","2.2 kg","A premium enthusiast keyboard with customization options and an integrated display.","Customizable typing experience"),
];

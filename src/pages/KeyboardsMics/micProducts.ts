import type { Laptop } from "../../types/Laptop";
import { gear } from "../../data/gear";

export const micProducts: Laptop[] = [
  { ...gear(701, "mics", "", "HYPERX", "QUADCAST S", 159, 4.7, "hyperx-quadcast-s", "RGB USB MIC",
    [["Type", "USB condenser"], ["Patterns", "4 polar patterns"], ["Lighting", "Customizable RGB"], ["Mute", "Tap-to-mute sensor"]],
    "Built-in shock mount", "N/A",
    "A plug-and-play USB microphone with RGB lighting, four pickup patterns and tap-to-mute.", "Plug and play over USB"), image: "/images/gear/mice1.avif" },
  { ...gear(702, "mics", "", "BLUE", "YETI", 129, 4.7, "blue-yeti", "STREAMER PICK",
    [["Type", "USB condenser"], ["Patterns", "4 polar patterns"], ["Capsules", "Triple-capsule array"], ["Controls", "Gain, mute and volume"]],
    "Desktop stand included", "N/A",
    "A popular USB microphone for streaming, podcasting and calls, with four pickup patterns.", "Plug and play over USB"), image: "/images/gear/mice2.jpg" },
  { ...gear(703, "mics", "", "SHURE", "MV7+", 279, 4.8, "shure-mv7-plus", "PODCAST GRADE",
    [["Type", "Dynamic"], ["Connection", "USB-C and XLR"], ["Controls", "Touch panel"], ["Software", "Companion app"]],
    "Hybrid USB and XLR output", "N/A",
    "A broadcast-style dynamic microphone that works over USB or XLR, great for voice in busy rooms.", "Reduces room noise"), image: "/images/gear/mice3.webp" },
  { ...gear(704, "mics", "", "ELGATO", "WAVE:3", 149, 4.7, "elgato-wave-3", "STREAMING MIC",
    [["Type", "USB condenser"], ["Pattern", "Cardioid"], ["Protection", "Clipguard anti-distortion"], ["Software", "Wave Link mixing"]],
    "Capacitive mute button", "N/A",
    "A clean-sounding USB microphone with anti-clipping protection and a built-in audio mixer app.", "Prevents loud-moment distortion"), image: "/images/gear/mice4.jpg" },
];

export interface ProductPhoto {
  image: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export const productPhotos: Record<number, ProductPhoto> = {
  502: { image: "/images/consoles/xbox-series-x-1tb.webp", author: "Der. Bellemer", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:Xbox_Series_X_2_(transparent_background).png" },
  503: { image: "/images/consoles/nintendo-switch-oled-model.webp", author: "PantheraLeo1359531", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_%E2%80%93_OLED-Modell_mit_gedockter_Konsole_20230506_HOF01624_RAW-Export.png" },
  504: { image: "/images/consoles/xbox-series-s-1tb.webp", author: "AsmodeanUnderscore", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Xbox_Series_S_with_controller.jpg" },
  505: { image: "/images/consoles/playstation-5-pro.webp", author: "BeatEmUps", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", source: "https://commons.wikimedia.org/wiki/File:PlayStation_5_Pro_no_disc_drive.jpg" },
  506: { image: "/images/consoles/nintendo-switch-2.webp", author: "AOMAF2024 from Wedel, Germany", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_console_in_handheld_mode.png" },
  508: { image: "/images/consoles/xbox-series-x-digital-edition.webp", author: "Kyu3a", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Xbox_Series_X_Digital.jpg" },
  702: { image: "/images/gear/blue-yeti.webp", author: "Guillaume Pasquier from Geneva", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Blue_Yeti_Blackout_USB_microphone_(51844234538).jpg" },
  704: { image: "/images/gear/elgato-wave-3.webp", author: "Masahiko OHKUBO", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:Elgato_Wave-3.jpg" },
  801: { image: "/images/gear/logitech-g-pro-x-superlight-2.webp", author: "Solomon203", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Logitech_Pro_X_Superlight_2_sample_20231216.jpg" },
  805: { image: "/images/gear/sony-dualsense.webp", author: "Alex Cochrane", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Playstation_DualSense_Controller.png" },
  806: { image: "/images/gear/xbox-wireless-controller.webp", author: "茅野ふたば", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Xbox_Wireless_Controller_black.jpg" },
  808: { image: "/images/gear/logitech-c922-pro.webp", author: "Zsinytwiki", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Webcam_(Logitech_c922).jpg" },
  809: { image: "/images/gear/corsair-st100-rgb-stand.webp", author: "Jaydenfromcanada", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", source: "https://commons.wikimedia.org/wiki/File:ST100VoidPro.jpg" },
  817: { image: "/images/gear/sony-dualsense-edge.webp", author: "Sonson2", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:DualSense_Edge_Controller.jpg" },
  818: { image: "/images/gear/xbox-elite-series-2.webp", author: "mliu92", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", source: "https://commons.wikimedia.org/wiki/File:Xbox_One_Elite_Wireless_Controller_Series_2_(Model_1797).jpg" },
  819: { image: "/images/gear/nintendo-switch-2-pro-controller.webp", author: "Kyu3a", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Nintendo_Switch_2_Pro_Controller.jpg" },
  821: { image: "/images/gear/razer-deathadder-elite.webp", author: "D-Kuru", license: "CC BY-SA 3.0 AT", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/at/", source: "https://commons.wikimedia.org/wiki/File:Razer_DeathAdder_Elite-front_oblique-ar_16to10-fs_PNr%C2%B00465.jpg" },
  822: { image: "/images/gear/logitech-g-pro-keyboard.webp", author: "AzureSaturn", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Logitech_G_PRO_TKL_gaming_keyboard_-_English_(United_States)_layout.jpg" },
  823: { image: "/images/gear/elgato-stream-deck-plus.webp", author: "TaurusEmerald", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Elgato_Stream_Deck_%2B.jpg" },
  824: { image: "/images/gear/elgato-hd60-s.webp", author: "ashley van steenacker", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:Elgato_Game_Capture_HD60_S_DSC02784.jpg" }
};

export const photoOf = (id: number): ProductPhoto | undefined => productPhotos[id];

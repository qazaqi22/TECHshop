import type { Laptop } from "../../types/Laptop";
import imagePaths from "../../data/verified-images.json";

// US retail price snapshot: B&H, December 12, 2026.
const products: Laptop[] = [
  {
    "id": 210,
    "brand": "AOC",
    "name": "Q27G40XMN",
    "category": "monitors",
    "price": 199.99,
    "rating": 0,
    "image": "https://cdn.sanity.io/images/hf5b3axp/production/5514ce95283cae3f2b8490a8e8164eaea3ea2a5b-5280x4920.png?auto=format&fit=max&w=1920",
    "badge": "VA MINI-LED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 2560 × 1440 · 180 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The AOC Q27G40XMN features a 27\" VA Mini-LED display with 2560 × 1440 resolution and a 180 Hz refresh rate. Connect via HDMI 2.0 / DisplayPort 1.4.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "180 Hz"
      ],
      [
        "Panel",
        "VA Mini-LED"
      ],
      [
        "Ports",
        "HDMI 2.0 / DisplayPort 1.4"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1979236-REG/aoc_q27g40xmn_27_mini_led_qhd_180hz.html"
  },
  {
    "id": 211,
    "brand": "AOC",
    "name": "27G4HX2",
    "category": "monitors",
    "price": 139.99,
    "rating": 0,
    "image": "",
    "badge": "IPS",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 1920 × 1080 · 200 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The AOC 27G4HX2 features a 27\" IPS display with 1920 × 1080 resolution and a 200 Hz refresh rate. Connect via HDMI 2.0 / DisplayPort 1.4.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "1920 × 1080"
      ],
      [
        "Refresh rate",
        "200 Hz"
      ],
      [
        "Panel",
        "IPS"
      ],
      [
        "Ports",
        "HDMI 2.0 / DisplayPort 1.4"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/2015154-REG/aoc_27g4hx2_27_full_hd_ips.html"
  },
  {
    "id": 212,
    "brand": "SAMSUNG",
    "name": "S39GD LS27D392GANXZA",
    "category": "monitors",
    "price": 89.99,
    "rating": 0,
    "image": "https://media.power-cdn.net/images/h-b62200710b1a09f80121c4009d22c19c/products/4256787/4256787_6_600x600_w_g.webp",
    "badge": "CURVED VA",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 1920 × 1080 · 100 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The SAMSUNG S39GD LS27D392GANXZA features a 27\" Curved VA display with 1920 × 1080 resolution and a 100 Hz refresh rate. Connect via HDMI 1.4 / VGA.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "1920 × 1080"
      ],
      [
        "Refresh rate",
        "100 Hz"
      ],
      [
        "Panel",
        "Curved VA"
      ],
      [
        "Ports",
        "HDMI 1.4 / VGA"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1993080-REG/samsung_ls27d392ganxza_27_full_hd_curved.html"
  },
  {
    "id": 213,
    "brand": "ASUS ROG",
    "name": "Strix OLED XG27AQDMG Gen 2",
    "category": "monitors",
    "price": 599,
    "rating": 0,
    "image": "https://cdn.x-kom.pl/i/setup/images/prod/big/product-new-big%2C%2C2026/2/pr_2026_2_9_6_40_18_802_03.jpg",
    "badge": "GLOSSY OLED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "26.5\" · 2560 × 1440 · 240 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ASUS ROG Strix OLED XG27AQDMG Gen 2 features a 26.5\" Glossy OLED display with 2560 × 1440 resolution and a 240 Hz refresh rate. Connect via HDMI 2.1 / DisplayPort 1.4.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "26.5\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "240 Hz"
      ],
      [
        "Panel",
        "Glossy OLED"
      ],
      [
        "Ports",
        "HDMI 2.1 / DisplayPort 1.4"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1957474-REG/asus_xg27aqdmgr_27_rog_swift_oled.html"
  },
  {
    "id": 214,
    "brand": "ASUS ROG",
    "name": "Swift OLED PG32UCWM",
    "category": "monitors",
    "price": 1399,
    "rating": 0,
    "image": "https://press.asus.com/assets/w_1920%2Ch_1920/30dd7354-09de-43da-95c5-480cf625ea36/ROG%20Swift%20OLED%20PG32UCWM%20_F.png",
    "badge": "OLED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "31.5\" · 3840 × 2160 · 240 Hz / 480 Hz FHD",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ASUS ROG Swift OLED PG32UCWM features a 31.5\" OLED display with 3840 × 2160 resolution and a 240 Hz / 480 Hz FHD refresh rate. Connect via HDMI / DisplayPort / USB-C.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "31.5\""
      ],
      [
        "Resolution",
        "3840 × 2160"
      ],
      [
        "Refresh rate",
        "240 Hz / 480 Hz FHD"
      ],
      [
        "Panel",
        "OLED"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / USB-C"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1995317-REG/asus_pg32ucwm_rog_32_4k_240hz.html"
  },
  {
    "id": 215,
    "brand": "ACER",
    "name": "AOPEN 27MGB0U P1BIIP",
    "category": "monitors",
    "price": 119.99,
    "rating": 0,
    "image": "",
    "badge": "IPS",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 2560 × 1440 · 144 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ACER AOPEN 27MGB0U P1BIIP features a 27\" IPS display with 2560 × 1440 resolution and a 144 Hz refresh rate. Connect via HDMI / DisplayPort.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "144 Hz"
      ],
      [
        "Panel",
        "IPS"
      ],
      [
        "Ports",
        "HDMI / DisplayPort"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1998722-REG/acer_um_hm0aa_101_27_wqhd_ips_144hz.html"
  },
  {
    "id": 216,
    "brand": "ACER",
    "name": "Nitro XF320QK P0bmiiphx",
    "category": "monitors",
    "price": 269.99,
    "rating": 0,
    "image": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7fa195ab-7a0e-49c8-a235-16f4768447ea.png",
    "badge": "VA",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "31.5\" · 3840 × 2160 · 144 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ACER Nitro XF320QK P0bmiiphx features a 31.5\" VA display with 3840 × 2160 resolution and a 144 Hz refresh rate. Connect via HDMI 2.1 / DisplayPort 1.4.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "31.5\""
      ],
      [
        "Resolution",
        "3840 × 2160"
      ],
      [
        "Refresh rate",
        "144 Hz"
      ],
      [
        "Panel",
        "VA"
      ],
      [
        "Ports",
        "HDMI 2.1 / DisplayPort 1.4"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/2010254-REG/acer_um_jx0aa_002_31_5_nitro_xf320qk_p0bmiiphx.html"
  },
  {
    "id": 217,
    "brand": "MSI",
    "name": "MAG 272QP QD-OLED X50",
    "category": "monitors",
    "price": 649.99,
    "rating": 0,
    "image": "",
    "badge": "QD-OLED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "26.5\" · 2560 × 1440 · 500 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The MSI MAG 272QP QD-OLED X50 features a 26.5\" QD-OLED display with 2560 × 1440 resolution and a 500 Hz refresh rate. Connect via HDMI / DisplayPort / USB-C.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "26.5\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "500 Hz"
      ],
      [
        "Panel",
        "QD-OLED"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / USB-C"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1917369-REG/msi_mag_272qp_qd_oled_x50_27_qd_oled_500hz_gaming.html"
  },
  {
    "id": 218,
    "brand": "MSI",
    "name": "MAG 274QF E20",
    "category": "monitors",
    "price": 159.99,
    "rating": 0,
    "image": "https://kccshop.vn/media/product/250-14150-m--n-h--nh-gaming-msi-mag-274qf-e20--27in--qhd--ips--200hz--0-5ms-_20260303150714_2_main.jpeg",
    "badge": "IPS",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 2560 × 1440 · 200 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The MSI MAG 274QF E20 features a 27\" IPS display with 2560 × 1440 resolution and a 200 Hz refresh rate. Connect via HDMI 2.0b / DisplayPort 1.4a.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "200 Hz"
      ],
      [
        "Panel",
        "IPS"
      ],
      [
        "Ports",
        "HDMI 2.0b / DisplayPort 1.4a"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1985073-REG/msi_mag274qfe20_27_qhd_rapid_ips.html"
  },
  {
    "id": 219,
    "brand": "ACER",
    "name": "CZ342CUR J0bmiphuzx",
    "category": "monitors",
    "price": 219.99,
    "rating": 0,
    "image": "https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_154825214?align=center&cdx=536&cdy=402&cox=0&coy=0&ex=536&ey=402&format=jpg&quality=80&resizesource=&sp=yes&strip=yes&trim=&unsharp=1.5x1+0.7+0.02&x=536&y=402",
    "badge": "CURVED VA",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "34\" · 3440 × 1440 · 120 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ACER CZ342CUR J0bmiphuzx features a 34\" Curved VA display with 3440 × 1440 resolution and a 120 Hz refresh rate. Connect via HDMI / DisplayPort / USB-C.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "34\""
      ],
      [
        "Resolution",
        "3440 × 1440"
      ],
      [
        "Refresh rate",
        "120 Hz"
      ],
      [
        "Panel",
        "Curved VA"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / USB-C"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/2001237-REG/acer_um_cc2aa_001_cz342cur_j0bmiphuzx_34_ultrawide.html"
  },
  {
    "id": 220,
    "brand": "ASUS ROG",
    "name": "Swift OLED PG32UCDMR",
    "category": "monitors",
    "price": 1299.99,
    "rating": 0,
    "image": "",
    "badge": "OLED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "31.5\" · 3840 × 2160 · 240 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The ASUS ROG Swift OLED PG32UCDMR features a 31.5\" OLED display with 3840 × 2160 resolution and a 240 Hz refresh rate. Connect via HDMI / DisplayPort / USB-C.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "31.5\""
      ],
      [
        "Resolution",
        "3840 × 2160"
      ],
      [
        "Refresh rate",
        "240 Hz"
      ],
      [
        "Panel",
        "OLED"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / USB-C"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1909662-REG/asus_pg32ucdmr_rog_swift_32_4k.html"
  },
  {
    "id": 221,
    "brand": "MSI",
    "name": "MPG 271QRX QD-OLED",
    "category": "monitors",
    "price": 629.99,
    "rating": 0,
    "image": "",
    "badge": "QD-OLED",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "27\" · 2560 × 1440 · 360 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The MSI MPG 271QRX QD-OLED features a 27\" QD-OLED display with 2560 × 1440 resolution and a 360 Hz refresh rate. Connect via HDMI / DisplayPort / USB-C.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "27\""
      ],
      [
        "Resolution",
        "2560 × 1440"
      ],
      [
        "Refresh rate",
        "360 Hz"
      ],
      [
        "Panel",
        "QD-OLED"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / USB-C"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1808681-REG/msi_mpg_271qrx_qd_oled_27_wqhd_oled_16_9.html"
  },
  {
    "id": 222,
    "brand": "SAMSUNG",
    "name": "Odyssey G9 G91F",
    "category": "monitors",
    "price": 999.99,
    "rating": 0,
    "image": "https://shop.samsung.com/ie/images/products/30072/35025/2000x2000/LS49FG910EUXXU.png",
    "badge": "CURVED VA",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "49\" · 5120 × 1440 · 144 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The SAMSUNG Odyssey G9 G91F features a 49\" Curved VA display with 5120 × 1440 resolution and a 144 Hz refresh rate. Connect via HDMI / DisplayPort.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "49\""
      ],
      [
        "Resolution",
        "5120 × 1440"
      ],
      [
        "Refresh rate",
        "144 Hz"
      ],
      [
        "Panel",
        "Curved VA"
      ],
      [
        "Ports",
        "HDMI / DisplayPort"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1892518-REG/samsung_ls49fg910enxza_49_odyssey_qd_oled_g91sd.html"
  },
  {
    "id": 223,
    "brand": "SAMSUNG",
    "name": "ViewFinity S50GC",
    "category": "monitors",
    "price": 189.99,
    "rating": 0,
    "image": "",
    "badge": "VA",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "34\" · 3440 × 1440 · 100 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The SAMSUNG ViewFinity S50GC features a 34\" VA display with 3440 × 1440 resolution and a 100 Hz refresh rate. Connect via HDMI / DisplayPort.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "34\""
      ],
      [
        "Resolution",
        "3440 × 1440"
      ],
      [
        "Refresh rate",
        "100 Hz"
      ],
      [
        "Panel",
        "VA"
      ],
      [
        "Ports",
        "HDMI / DisplayPort"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1736766-REG/samsung_ls34c502ganxza_s34c50_34_21_9_freesync.html"
  },
  {
    "id": 224,
    "brand": "LG",
    "name": "UltraFine 40WT95UF-W",
    "category": "monitors",
    "price": 1599.99,
    "rating": 0,
    "image": "",
    "badge": "CURVED IPS",
    "processor": "N/A",
    "graphics": "N/A",
    "ram": "N/A",
    "storage": "N/A",
    "display": "39.7\" · 5120 × 2160 · 120 Hz",
    "cooling": "N/A",
    "weight": "N/A",
    "description": "The LG UltraFine 40WT95UF-W features a 39.7\" Curved IPS display with 5120 × 2160 resolution and a 120 Hz refresh rate. Connect via HDMI / DisplayPort / Thunderbolt 5.",
    "benchmark": "N/A",
    "highlights": [
      [
        "Screen size",
        "39.7\""
      ],
      [
        "Resolution",
        "5120 × 2160"
      ],
      [
        "Refresh rate",
        "120 Hz"
      ],
      [
        "Panel",
        "Curved IPS"
      ],
      [
        "Ports",
        "HDMI / DisplayPort / Thunderbolt 5"
      ]
    ],
    "sourceUrl": "https://www.bhphotovideo.com/c/product/1951545-REG/lg_40wt95uf_w_40_ultrafine_wuhd_5k2k.html"
  }
];

export const monitorProducts: Laptop[] = products.map(product => ({
  ...product, image: (imagePaths as Record<string, string>)[String(product.id)] || product.image
}));

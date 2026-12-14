// PRODUCTS ON SALE
// To put a product on sale: add its id and its previous (higher) price below.
// To end a sale: delete its line. Every product listed here shows up on the Offers page automatically,
// with the old price crossed out and the discount percentage.
export const offers: Record<number, number> = {
  3: 2899,    // Legion Pro 7i
  5: 2499,    // Zephyrus G16
  6: 2199,    // Predator Helios 16
  104: 2499,  // OMEN 45L
  202: 799,   // LG UltraGear 27GR95QE
  204: 899,   // Alienware AW2725DF
  302: 219,   // Logitech G PRO X TKL
  303: 269,   // Razer BlackWidow V4 Pro
  401: 399,   // Sony WH-1000XM5
  403: 199,   // HyperX Cloud III
  504: 399,   // Xbox Series S
  601: 649,   // Secretlab Titan Evo
  603: 429,   // Corsair T3 Rush
  702: 169,   // Blue Yeti
  803: 49,    // SteelSeries QcK Heavy XXL
  805: 79,    // DualSense
  503: 379,
  505: 799,
  508: 499,
  817: 219,
  818: 199,
  821: 79,
  808: 99     // Logitech C922
};

export function oldPriceOf(id: number, price: number): number | undefined {
  const old = offers[id];
  return old && old > price ? old : undefined;
}

export function discountPercent(id: number, price: number): number {
  const old = oldPriceOf(id, price);
  return old ? Math.round((1 - price / old) * 100) : 0;
}

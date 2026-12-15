# TECHZone — Organized Web 1 Project

## Run locally

Open this folder (the one containing package.json) in VS Code.

```sh
npm install
npm run dev
```

Production build: `npm run build`.

## Project structure

Every page has its own folder under `src/pages/`. Category pages have their own
component, category rules, and product-data files (where applicable).

| Folder | Responsibility |
| --- | --- |
| Home | Landing page and its CSS |
| Laptops | Laptop page and laptopProducts.ts |
| Desktops | Desktop page and desktopProducts.ts |
| GamingChairs | Chair page and chairProducts.ts |
| KeyboardsMics | Combined keyboard/microphone page, keyboardProducts.ts and micProducts.ts |
| Monitors | Monitor page, filters and monitorProducts.ts |
| Audio | Audio page and audioProducts.ts |
| GamingAccessories | Accessory page, filters and accessoryProducts.ts |
| Consoles | Console page and consoleProducts.ts |
| Offers | Sale page and offerPrices.ts |
| AllProducts | All products and search results |
| ProductDetails | Individual product detail page and its CSS |
| Cart | Shopping cart |
| Wishlist | Wishlist |
| Brands | Brand catalogue |
| Games | Game catalogue and its CSS |
| Account | Account page |
| Contact | Contact page |
| About | About page and its CSS |
| NotFound | 404 fallback |

## Shared files

- `src/App.tsx`: original routes and common page shell.
- `src/components/CategoryRouter.tsx`: selects the correct category component.
- `src/components/CategoryPage.tsx`: reusable category layout and filtering UI.
- `src/components/LaptopGrid.tsx`, `LaptopCard.tsx`, `ProductImage.tsx`: shared product presentation.
- `src/data/catalog.ts`: combines all individual product arrays in the original order.
- `src/data/gear.ts`, `makeProduct.ts`: shared product constructors.
- `src/data/verifiedGear.ts` and image JSON files: original photo and reference overrides.
- `src/context/StoreContext.tsx`: cart and wishlist state.
- `src/styles/`: shared CSS (including catalog, product cards, cart/forms, navbar, footer and global styles).
- `public/images/`: original image files and URL paths, unchanged.

This archive contains the active Vite application. Unused duplicate root-level
source directories from the supplied ZIP are omitted; the original archive is
unmodified. The dependencies and generated dist folder are not included.

Validation: production build passed; the 57 product objects and server-rendered
HTML for 31 routes were compared with the original version and remained identical.
All local product image paths exist. Interactive browser testing could not be
completed because a local Chromium executable was unavailable.

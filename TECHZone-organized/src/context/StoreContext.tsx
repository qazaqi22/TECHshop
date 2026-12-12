import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Laptop } from "../types/Laptop";

interface StoreContextValue {
  cart: Laptop[];
  wishlist: number[];
  addToCart: (laptop: Laptop) => void;
  removeFromCart: (id: number) => void;
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
}
const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Laptop[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const addToCart = (laptop: Laptop) => setCart((old) => old.some((x) => x.id === laptop.id) ? old : [...old, laptop]);
  const removeFromCart = (id: number) => setCart((old) => old.filter((x) => x.id !== id));
  const toggleWishlist = (id: number) => setWishlist((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const value = useMemo(() => ({
    cart, wishlist, addToCart, removeFromCart, toggleWishlist,
    isWishlisted: (id: number) => wishlist.includes(id)
  }), [cart, wishlist]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
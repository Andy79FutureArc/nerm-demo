"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { MERCH_ITEMS, type MerchItem } from "@/lib/constants";

export interface CartLine {
  item: MerchItem;
  qty: number;
  lineTotalInr: number;
}

interface CartContextValue {
  lines: CartLine[];
  totalCount: number;
  totalInr: number;
  getQty: (itemId: string) => number;
  changeQty: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  merchCheckoutOpen: boolean;
  openMerchCheckout: () => void;
  closeMerchCheckout: () => void;
}

const CartContext = createContext<CartContextValue>({
  lines: [],
  totalCount: 0,
  totalInr: 0,
  getQty: () => 0,
  changeQty: () => {},
  removeItem: () => {},
  clearCart: () => {},
  drawerOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
  toggleDrawer: () => {},
  merchCheckoutOpen: false,
  openMerchCheckout: () => {},
  closeMerchCheckout: () => {},
});

export function useCart() {
  return useContext(CartContext);
}

/**
 * In-memory shared merch cart store (React state only; resets on reload).
 * Prices come exclusively from MERCH_ITEMS in lib/constants.ts.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [merchCheckoutOpen, setMerchCheckoutOpen] = useState(false);

  const getQty = useCallback(
    (itemId: string) => quantities[itemId] ?? 0,
    [quantities]
  );

  const changeQty = useCallback((itemId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      const next = Math.max(0, current + delta);
      if (next === current) return prev;
      const copy = { ...prev };
      if (next === 0) {
        delete copy[itemId];
      } else {
        copy[itemId] = next;
      }
      return copy;
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setQuantities((prev) => {
      if (!(itemId in prev)) return prev;
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  }, []);

  const clearCart = useCallback(() => {
    setQuantities((prev) => (Object.keys(prev).length === 0 ? prev : {}));
  }, []);

  const lines = useMemo<CartLine[]>(() => {
    return MERCH_ITEMS.map((item) => {
      const qty = quantities[item.id] ?? 0;
      return {
        item,
        qty,
        lineTotalInr: item.priceInr * qty,
      };
    }).filter((line) => line.qty > 0);
  }, [quantities]);

  const totalCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty, 0),
    [lines]
  );

  const totalInr = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotalInr, 0),
    [lines]
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((o) => !o), []);

  const openMerchCheckout = useCallback(() => {
    setMerchCheckoutOpen(true);
  }, []);

  const closeMerchCheckout = useCallback(() => {
    setMerchCheckoutOpen(false);
  }, []);

  return (
    <CartContext.Provider
      value={{
        lines,
        totalCount,
        totalInr,
        getQty,
        changeQty,
        removeItem,
        clearCart,
        drawerOpen,
        openDrawer,
        closeDrawer,
        toggleDrawer,
        merchCheckoutOpen,
        openMerchCheckout,
        closeMerchCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

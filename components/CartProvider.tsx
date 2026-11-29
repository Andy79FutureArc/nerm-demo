"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { PassAudience, PassDay, TicketTier } from "@/lib/constants";
import { addPassToCart, changeCartQty, type CartEntry, type CartLine } from "@/lib/cart";

interface CartContextValue {
  lines: CartLine[];
  totalCount: number;
  totalInr: number;
  getQty: (itemId: string) => number;
  changeQty: (itemId: string, delta: number) => void;
  addPass: (tierId: TicketTier["id"], audience: PassAudience, day?: PassDay) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  checkoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
}

const CartContext = createContext<CartContextValue>({
  lines: [], totalCount: 0, totalInr: 0, getQty: () => 0,
  changeQty: () => {}, addPass: () => {}, removeItem: () => {}, clearCart: () => {},
  drawerOpen: false, openDrawer: () => {}, closeDrawer: () => {}, toggleDrawer: () => {},
  checkoutOpen: false, openCheckout: () => {}, closeCheckout: () => {},
});

export function useCart() { return useContext(CartContext); }

/** In-memory merchandise and pass cart; all prices come from constants. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const getQty = useCallback((id: string) => entries.find((entry) => entry.id === id)?.qty ?? 0, [entries]);
  const changeQty = useCallback((id: string, delta: number) => setEntries((current) => changeCartQty(current, id, delta)), []);
  const addPass = useCallback((id: TicketTier["id"], audience: PassAudience, day?: PassDay) => setEntries((current) => addPassToCart(current, id, audience, day)), []);
  const removeItem = useCallback((id: string) => setEntries((current) => current.filter((entry) => entry.id !== id)), []);
  const clearCart = useCallback(() => setEntries([]), []);
  const lines = useMemo<CartLine[]>(() => entries.map((entry) => ({ ...entry, lineTotalInr: entry.item.priceInr * entry.qty })), [entries]);
  const totalCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const totalInr = lines.reduce((sum, line) => sum + line.lineTotalInr, 0);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((open) => !open), []);
  const openCheckout = useCallback(() => setCheckoutOpen(true), []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  return <CartContext.Provider value={{ lines, totalCount, totalInr, getQty, changeQty, addPass, removeItem, clearCart, drawerOpen, openDrawer, closeDrawer, toggleDrawer, checkoutOpen, openCheckout, closeCheckout }}>{children}</CartContext.Provider>;
}

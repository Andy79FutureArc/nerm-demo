import { MERCH_ITEMS, TICKET_TIERS, type MerchItem, type TicketTier, type PassAudience, type PassDay } from "./constants";

type CartEntryBase = { id: string; qty: number };
export type CartEntry = CartEntryBase & (
  | { kind: "merch"; item: MerchItem }
  | { kind: "pass"; item: TicketTier; audience: PassAudience | "Everyone"; day?: PassDay }
);
export type CartLine = CartEntry & { lineTotalInr: number };

export function changeCartQty(entries: CartEntry[], id: string, delta: number): CartEntry[] {
  const existing = entries.find((entry) => entry.id === id);
  const merch = MERCH_ITEMS.find((item) => item.id === id);
  if (!existing && !merch) return entries;
  const qty = Math.max(0, Math.min(existing?.kind === "pass" ? 5 : Infinity, (existing?.qty ?? 0) + delta));
  if (qty === 0) return entries.filter((entry) => entry.id !== id);
  if (existing) return entries.map((entry) => entry.id === id ? { ...entry, qty } : entry);
  return merch ? [...entries, { id, kind: "merch", item: merch, qty }] : entries;
}

export function addPassToCart(entries: CartEntry[], tierId: TicketTier["id"], audience: PassAudience, day?: PassDay): CartEntry[] {
  const item = TICKET_TIERS.find((tier) => tier.id === tierId);
  if (!item || (item.audience !== "Everyone" && item.audience !== audience)) return entries;
  if (item.id === "public-day" && !["Day 1", "Day 2", "Day 3"].includes(day ?? "")) return entries;
  const selectedDay = item.id === "public-day" ? day : undefined;
  const id = item.id === "vip" ? "pass:vip" : `pass:${item.id}:${audience}:${selectedDay ?? "all"}`;
  if (entries.some((entry) => entry.id === id)) return changeCartQty(entries, id, 1);
  return [...entries, { id, kind: "pass", item, qty: 1, audience: item.id === "vip" ? "Everyone" : audience, day: selectedDay }];
}

export function cartLineDetails(line: CartEntry): string {
  return line.kind === "pass" ? `${line.audience}${line.day ? ` · ${line.day}` : ""}` : "";
}

"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  Smartphone,
  X,
} from "lucide-react";
import {
  CLUB_PATCHES,
  EVENT_NAME,
  TICKET_TIERS,
  type TicketTier,
} from "@/lib/constants";
import type { CartLine } from "./CartProvider";

interface CheckoutModalProps {
  tier: TicketTier | null;
  merchMode?: boolean;
  merchLines?: CartLine[];
  merchTotalInr?: number;
  onMerchSuccess?: () => void;
  onClose: () => void;
}

interface MerchOrderSnapshot {
  lines: CartLine[];
  totalInr: number;
}

function SampleQrGraphic() {
  // Deterministic 11x11 SVG matrix clearly stamped "SAMPLE"
  const pattern = [
    "11111010111",
    "10001001101",
    "10101010101",
    "10001000101",
    "11111011111",
    "00000010000",
    "10110110101",
    "01001001010",
    "11111010110",
    "10001001001",
    "10101011101",
  ];

  return (
    <div className="relative mx-auto flex flex-col items-center rounded-[16px] border border-white/20 bg-white p-4 text-[#070B14] shadow-xl">
      <svg
        viewBox="0 0 110 110"
        className="h-36 w-36"
        role="img"
        aria-label="SAMPLE placeholder ticket QR graphic"
      >
        <rect width="110" height="110" fill="#FFFFFF" />
        {pattern.map((row, r) =>
          row.split("").map((cell, c) =>
            cell === "1" ? (
              <rect
                key={`${r}-${c}`}
                x={c * 10 + 1}
                y={r * 10 + 1}
                width="8"
                height="8"
                rx="1"
                fill="#070B14"
              />
            ) : null
          )
        )}
      </svg>

      {/* Explicit SAMPLE watermark/badge */}
      <span className="mt-2 rounded-full border border-[#FF2E88] bg-[#FF2E88]/10 px-3 py-0.5 text-[11px] font-extrabold tracking-[0.24em] text-[#FF2E88] uppercase">
        SAMPLE
      </span>
    </div>
  );
}

/**
 * Fake checkout modal for the pitch demo.
 * Supports ticket passes (unchanged) and merch orders from the shared cart.
 * Clearly labelled "DEMO: no payment is taken" / "Demo only, no real payment"
 * and stores zero data.
 */
export default function CheckoutModal({
  tier,
  merchMode = false,
  merchLines = [],
  merchTotalInr = 0,
  onMerchSuccess,
  onClose,
}: CheckoutModalProps) {
  const isMerch = merchMode && !tier;
  const isOpen = Boolean(tier || isMerch);

  const [selectedTierId, setSelectedTierId] = useState<TicketTier["id"]>(
    tier?.id ?? "rider-camping"
  );
  const [riderName, setRiderName] = useState("");
  const [clubName, setClubName] = useState("Independent Rider");
  const [quantity, setQuantity] = useState(1);
  const [paymentTab, setPaymentTab] = useState<"upi" | "card">("upi");
  const [upiId, setUpiId] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedMerch, setConfirmedMerch] =
    useState<MerchOrderSnapshot | null>(null);

  // Reset transient form state whenever modal opens for a ticket tier or merch order
  useEffect(() => {
    if (!isOpen) return;
    if (tier) {
      setSelectedTierId(tier.id);
    }
    setRiderName("");
    setClubName("Independent Rider");
    setQuantity(1);
    setPaymentTab("upi");
    setUpiId("");
    setConfirmedRef(null);
    setConfirmedMerch(null);
  }, [isOpen, tier]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeTier =
    TICKET_TIERS.find((t) => t.id === selectedTierId) ?? TICKET_TIERS[0];
  const ticketTotalInr = activeTier.priceInr * quantity;
  const displayTotalInr = isMerch ? merchTotalInr : ticketTotalInr;
  const formattedTotal = `₹ ${displayTotalInr.toLocaleString("en-IN")}`;
  const merchItemCount = merchLines.reduce((sum, l) => sum + l.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isMerch && merchLines.length === 0) return;

    const code = Math.floor(1000 + Math.random() * 9000);
    if (isMerch) {
      setConfirmedMerch({
        lines: merchLines.map((l) => ({ ...l })),
        totalInr: merchTotalInr,
      });
      setConfirmedRef(`DEMO-${code}`);
      onMerchSuccess?.();
      return;
    }

    setConfirmedRef(`DEMO-${code}`);
  };

  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#070B14]/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div
        className="glass glass-rim-amber relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[22px] p-6 sm:p-7 text-[#F5F7FA]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prominent Demo Notice Banner */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-[12px] border border-[#FFB347]/50 bg-[#FFB347]/15 px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-[#FFB347] uppercase">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {isMerch
              ? "DEMO: no payment is taken · Demo only, no real payment"
              : "DEMO: no payment is taken"}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close checkout modal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {!confirmedRef ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2
                id="checkout-modal-title"
                className="headline-display text-3xl sm:text-4xl text-white"
              >
                {isMerch ? `${EVENT_NAME} · MERCH CHECKOUT` : `${EVENT_NAME} · PASS CHECKOUT`}
              </h2>
              <p className="mt-1 text-[11px] tracking-[0.14em] text-[#B6C4D8] uppercase">
                Demo only, no real payment · No data stored
              </p>
            </div>

            {isMerch ? (
              <div className="space-y-2 rounded-[14px] border border-white/15 bg-white/5 p-3.5 text-xs">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-[#2EE6D6] uppercase">
                  Order Lines ({merchItemCount} items)
                </p>
                <ul className="divide-y divide-white/10">
                  {merchLines.map(({ item, qty, lineTotalInr }) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <span className="text-white">
                        {qty}× {item.name}
                      </span>
                      <span className="font-semibold text-[#FFB347] tabular-nums">
                        ₹ {lineTotalInr.toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              /* Ticket Tier Selector (unchanged) */
              <div className="grid grid-cols-3 gap-2">
                {TICKET_TIERS.map((t) => {
                  const selected = t.id === activeTier.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTierId(t.id)}
                      className={`cursor-pointer rounded-[12px] border px-2.5 py-2 text-left transition-colors ${
                        selected
                          ? "border-[#FFB347] bg-[#FFB347]/15 text-white"
                          : "border-white/15 bg-white/5 text-[#B6C4D8] hover:border-white/30"
                      }`}
                    >
                      <span className="block font-display-clean text-sm tracking-wider">
                        {t.name}
                      </span>
                      <span className="block text-xs font-semibold text-[#FFB347]">
                        {t.priceFormatted}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Rider Name */}
            <div>
              <label
                htmlFor="checkout-rider-name"
                className="block text-[11px] font-semibold tracking-[0.16em] text-[#D8E2F0] uppercase"
              >
                Rider Name
              </label>
              <input
                id="checkout-rider-name"
                type="text"
                required
                value={riderName}
                onChange={(e) => setRiderName(e.target.value)}
                placeholder="Enter full name"
                className="mt-1.5 w-full rounded-[12px] border border-white/20 bg-[#070B14]/75 px-3.5 py-2.5 text-sm text-white placeholder:text-[#7E90A8] focus:border-[#2EE6D6] focus:outline-none"
              />
            </div>

            {/* Club Dropdown (& Quantity for tickets only) */}
            <div
              className={`grid grid-cols-1 gap-3 ${
                isMerch ? "" : "sm:grid-cols-3"
              }`}
            >
              <div className={isMerch ? "" : "sm:col-span-2"}>
                <label
                  htmlFor="checkout-club"
                  className="block text-[11px] font-semibold tracking-[0.16em] text-[#D8E2F0] uppercase"
                >
                  Riding Club
                </label>
                <select
                  id="checkout-club"
                  value={clubName}
                  onChange={(e) => setClubName(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-white/20 bg-[#070B14]/90 px-3 py-2.5 text-sm text-white focus:border-[#2EE6D6] focus:outline-none"
                >
                  <option value="Independent Rider">Independent Rider</option>
                  {CLUB_PATCHES.map((club) => (
                    <option key={club.id} value={club.name}>
                      {club.name}
                    </option>
                  ))}
                </select>
              </div>

              {!isMerch && (
                <div>
                  <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#D8E2F0] uppercase">
                    Quantity
                  </span>
                  <div className="mt-1.5 flex h-[42px] items-center justify-between rounded-[12px] border border-white/20 bg-[#070B14]/75 px-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="cursor-pointer rounded p-1 text-[#B6C4D8] hover:text-white"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="font-display-clean text-xl text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                      className="cursor-pointer rounded p-1 text-[#B6C4D8] hover:text-white"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* UPI / Card Tabs */}
            <div className="space-y-3 rounded-[14px] border border-white/15 bg-white/5 p-3.5">
              <div className="grid grid-cols-2 gap-2" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={paymentTab === "upi"}
                  onClick={() => setPaymentTab("upi")}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-[10px] py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    paymentTab === "upi"
                      ? "bg-[#2EE6D6]/20 text-[#2EE6D6] border border-[#2EE6D6]/60"
                      : "text-[#B6C4D8] hover:text-white border border-transparent"
                  }`}
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  <span>UPI</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={paymentTab === "card"}
                  onClick={() => setPaymentTab("card")}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-[10px] py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    paymentTab === "card"
                      ? "bg-[#2EE6D6]/20 text-[#2EE6D6] border border-[#2EE6D6]/60"
                      : "text-[#B6C4D8] hover:text-white border border-transparent"
                  }`}
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>Card</span>
                </button>
              </div>

              {paymentTab === "upi" ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="sample-rider@upi (demo only)"
                    className="w-full rounded-[10px] border border-white/15 bg-[#070B14]/75 px-3 py-2 text-xs text-white placeholder:text-[#7E90A8] focus:border-[#2EE6D6] focus:outline-none"
                  />
                  <div className="flex gap-2 text-[10px] tracking-wider text-[#B6C4D8] uppercase">
                    {["GPay", "PhonePe", "Paytm"].map((app) => (
                      <span
                        key={app}
                        className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    readOnly
                    value="4000 •••• •••• 0000 (DEMO)"
                    aria-label="Sample card number"
                    className="col-span-2 rounded-[10px] border border-white/15 bg-[#070B14]/75 px-3 py-2 text-xs text-[#B6C4D8]"
                  />
                  <input
                    type="text"
                    readOnly
                    value="MM / YY"
                    aria-label="Sample expiry"
                    className="rounded-[10px] border border-white/15 bg-[#070B14]/75 px-3 py-2 text-xs text-[#B6C4D8]"
                  />
                  <input
                    type="text"
                    readOnly
                    value="CVV"
                    aria-label="Sample CVV"
                    className="rounded-[10px] border border-white/15 bg-[#070B14]/75 px-3 py-2 text-xs text-[#B6C4D8]"
                  />
                </div>
              )}
            </div>

            {/* Total + Submit */}
            <div className="flex items-center justify-between border-t border-white/15 pt-4">
              <div>
                <span className="block text-[10px] tracking-[0.16em] text-[#B6C4D8] uppercase">
                  {isMerch
                    ? `Sample Total (${merchItemCount} items)`
                    : `Sample Total (${quantity}× ${activeTier.name})`}
                </span>
                <span className="font-display-clean text-3xl text-[#FFB347]">
                  {formattedTotal}
                </span>
              </div>

              <button
                type="submit"
                className="btn-amber inline-flex cursor-pointer items-center gap-2 rounded-[12px] px-5 py-3 text-xs sm:text-sm"
              >
                <span>{isMerch ? "PREVIEW ORDER" : "PREVIEW PASS"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-5 text-center">
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2
                className="h-10 w-10 text-[#2EE6D6]"
                aria-hidden="true"
              />
              <h2
                id="checkout-modal-title"
                className="headline-display text-3xl sm:text-4xl text-white"
              >
                {confirmedMerch
                  ? `${EVENT_NAME} · SAMPLE ORDER CONFIRMED`
                  : `${EVENT_NAME} · SAMPLE PASS PREVIEW`}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FFB347] uppercase">
                DEMO: no payment is taken · Demo only, no real payment · Nothing
                stored
              </p>
            </div>

            <SampleQrGraphic />

            <div className="rounded-[14px] border border-white/15 bg-white/5 p-4 text-left text-xs space-y-1.5">
              <p className="flex justify-between">
                <span className="text-[#7E90A8] uppercase">Reference</span>
                <span className="font-bold text-[#2EE6D6]">{confirmedRef}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-[#7E90A8] uppercase">Rider</span>
                <span className="font-semibold text-white">
                  {riderName || "Demo Rider"}
                </span>
              </p>
              <p className="flex justify-between">
                <span className="text-[#7E90A8] uppercase">Club</span>
                <span className="text-[#E2E8F0]">{clubName}</span>
              </p>

              {confirmedMerch ? (
                <>
                  <div className="border-t border-white/10 pt-2 space-y-1">
                    {confirmedMerch.lines.map(({ item, qty, lineTotalInr }) => (
                      <p key={item.id} className="flex justify-between">
                        <span className="text-[#D8E2F0]">
                          {qty}× {item.name}
                        </span>
                        <span className="text-[#FFB347] tabular-nums">
                          ₹ {lineTotalInr.toLocaleString("en-IN")}
                        </span>
                      </p>
                    ))}
                  </div>
                  <p className="flex justify-between border-t border-white/10 pt-1.5 font-semibold">
                    <span className="text-[#7E90A8] uppercase">Total</span>
                    <span className="text-[#FFB347] tabular-nums">
                      ₹ {confirmedMerch.totalInr.toLocaleString("en-IN")}
                    </span>
                  </p>
                </>
              ) : (
                <p className="flex justify-between">
                  <span className="text-[#7E90A8] uppercase">Pass</span>
                  <span className="text-[#FFB347]">
                    {quantity}× {activeTier.name} ({formattedTotal})
                  </span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="btn-amber w-full cursor-pointer rounded-[12px] px-6 py-3 text-xs sm:text-sm"
            >
              DONE (CLOSE DEMO)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

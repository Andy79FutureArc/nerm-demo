"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Smartphone,
  X,
} from "lucide-react";
import {
  CLUB_PATCHES,
  EVENT_NAME,
  EVENT_START_DATE,
  RESERVATION_DAYS,
} from "@/lib/constants";
import { cartLineDetails, type CartLine } from "@/lib/cart";

interface CheckoutModalProps {
  lines: CartLine[];
  totalInr: number;
  onSuccess: () => void;
  onClose: () => void;
}

interface OrderSnapshot {
  lines: CartLine[];
  totalInr: number;
}

function OrderLines({ lines }: { lines: CartLine[] }) {
  return <ul className="divide-y divide-white/10">
    {lines.map((line) => <li key={line.id} className="flex items-start justify-between gap-3 py-2">
      <span className="min-w-0 text-white">{line.qty}× {line.item.name}
        {line.kind === "pass" && <span className="mt-1 block text-[#2EE6D6]">{cartLineDetails(line)}</span>}
      </span>
      <span className="shrink-0 font-semibold text-[#FFB347]">₹ {line.lineTotalInr.toLocaleString("en-IN")}</span>
    </li>)}
  </ul>;
}

interface ReservationDeadline {
  payByFormatted: string;
  cappedToEventDate: boolean;
}

function isRealEventDate(value: string): boolean {
  if (!value || value.includes("TBC")) return false;
  return !Number.isNaN(Date.parse(value));
}

function formatReadableDate(date: Date): string {
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function computeReservationDeadline(): ReservationDeadline {
  const now = new Date();
  const payBy = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + RESERVATION_DAYS
  );

  if (isRealEventDate(EVENT_START_DATE)) {
    const eventDate = new Date(EVENT_START_DATE);
    const eventDay = new Date(
      eventDate.getFullYear(),
      eventDate.getMonth(),
      eventDate.getDate()
    );
    if (payBy.getTime() >= eventDay.getTime()) {
      return {
        payByFormatted: formatReadableDate(eventDay),
        cappedToEventDate: true,
      };
    }
  }

  return {
    payByFormatted: formatReadableDate(payBy),
    cappedToEventDate: false,
  };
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
 * Supports ticket passes ("Pay now" or "Reserve now, pay within RESERVATION_DAYS days")
 * and merch orders from the shared cart. Stores zero data.
 */
export default function CheckoutModal({ lines, totalInr, onSuccess, onClose }: CheckoutModalProps) {
  const [bookingMode, setBookingMode] = useState<"pay-now" | "reserve">(
    "pay-now"
  );
  const [riderName, setRiderName] = useState("");
  const [clubName, setClubName] = useState("Independent Rider");
  const [paymentTab, setPaymentTab] = useState<"upi" | "card">("upi");
  const [upiId, setUpiId] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] =
    useState<OrderSnapshot | null>(null);
  const [confirmedDeadline, setConfirmedDeadline] =
    useState<ReservationDeadline | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const orderLines = confirmedOrder?.lines ?? lines;
  const hasPasses = orderLines.some((line) => line.kind === "pass");
  const formattedTotal = `₹ ${(confirmedOrder?.totalInr ?? totalInr).toLocaleString("en-IN")}`;
  const itemCount = orderLines.reduce((sum, line) => sum + line.qty, 0);
  const isReserve = hasPasses && bookingMode === "reserve";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return;
    const code = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({ lines: lines.map((line) => ({ ...line })), totalInr });
    if (isReserve) {
      setConfirmedDeadline(computeReservationDeadline());
    } else {
      setConfirmedDeadline(null);
    }

    setConfirmedRef(`DEMO-${code}`);
    onSuccess();
  };

  return (
    <>
      {/* Dimmed backdrop below StickyCTA (z-30) so the sticky ticket button stays uncovered */}
      <div
        className="fixed inset-0 z-[25] bg-[#070B14]/82"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="checkout-overlay pointer-events-none fixed inset-0 z-[55] flex items-center justify-center p-3 pb-20 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
      >
        <div
          className="checkout-panel pointer-events-auto glass glass-rim-amber relative max-h-[calc(100dvh-96px)] sm:max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[22px] p-5 sm:p-7 text-[#F5F7FA]"
          onClick={(e) => e.stopPropagation()}
        >
        {/* Prominent Demo Notice Banner */}
        <div className="mb-4 flex items-center justify-between gap-3 rounded-[12px] border border-[#FFB347]/50 bg-[#FFB347]/15 px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-[#FFB347] uppercase">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            DEMO: no payment is taken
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
                {`${EVENT_NAME} · ${hasPasses ? "PASS" : "MERCH"} CHECKOUT`}
              </h2>
              <p className="mt-1 text-[11px] tracking-[0.14em] text-[#B6C4D8] uppercase">
                Demo only, no real payment · No data stored
              </p>
            </div>

            <div className="space-y-2 rounded-[14px] border border-white/15 bg-white/5 p-3.5 text-xs">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#2EE6D6] uppercase">Order summary ({itemCount} items)</p>
              <OrderLines lines={orderLines} />
            </div>
            {hasPasses && (
              <>
                {/* Ticket Payment Option: Pay now vs Reserve now, pay within RESERVATION_DAYS days */}
                <div
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                  role="radiogroup"
                  aria-label="Booking option"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={bookingMode === "pay-now"}
                    onClick={() => setBookingMode("pay-now")}
                    className={`cursor-pointer rounded-[12px] border px-3 py-2.5 text-left text-xs font-semibold tracking-wide transition-colors ${
                      bookingMode === "pay-now"
                        ? "border-[#2EE6D6] bg-[#2EE6D6]/15 text-white"
                        : "border-white/15 bg-white/5 text-[#B6C4D8] hover:border-white/30"
                    }`}
                  >
                    Pay now
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={bookingMode === "reserve"}
                    onClick={() => setBookingMode("reserve")}
                    className={`cursor-pointer rounded-[12px] border px-3 py-2.5 text-left text-xs font-semibold tracking-wide transition-colors ${
                      bookingMode === "reserve"
                        ? "border-[#FFB347] bg-[#FFB347]/15 text-white"
                        : "border-white/15 bg-white/5 text-[#B6C4D8] hover:border-white/30"
                    }`}
                  >
                    Reserve now, pay within {RESERVATION_DAYS} days
                  </button>
                </div>
              </>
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
              className="grid grid-cols-1 gap-3"
            >
              <div >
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

            </div>

            {/* UPI / Card Tabs for Pay now, or Placeholder Reserve Notice */}
            {isReserve ? (
              <div className="space-y-1.5 rounded-[14px] border border-[#FFB347]/35 bg-[#FFB347]/10 p-3.5 text-xs text-[#E2E8F0]">
                <p className="flex items-center gap-2 font-semibold text-[#FFB347]">
                  <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Reserve now, pay within {RESERVATION_DAYS} days
                </p>
                <p className="text-[11px] text-[#B6C4D8]">
                  Unpaid reservations are released after the deadline [POLICY TBC]
                </p>
                <p className="text-[11px] text-[#7E90A8]">
                  [PAYMENT INSTRUCTIONS TBC]
                </p>
              </div>
            ) : (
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
            )}

            {/* Total + Submit */}
            <div className="checkout-total flex items-center justify-between gap-3 border-t border-white/15 pt-4">
              <div>
                <span className="block text-[10px] tracking-[0.16em] text-[#B6C4D8] uppercase">
                  {`Sample Total (${itemCount} items)`}
                </span>
                <span className="font-display-clean text-3xl text-[#FFB347]">
                  {formattedTotal}
                </span>
              </div>

              <button
                type="submit"
                className="btn-amber inline-flex cursor-pointer items-center gap-2 rounded-[12px] px-5 py-3 text-xs sm:text-sm"
              >
                <span>
                  {isReserve ? "RESERVE PASS" : hasPasses ? "PREVIEW PASS" : "PREVIEW ORDER"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2
                className="h-10 w-10 text-[#2EE6D6]"
                aria-hidden="true"
              />
              <h2
                id="checkout-modal-title"
                className="headline-display text-3xl sm:text-4xl text-white"
              >
                {`${EVENT_NAME} · ${confirmedDeadline ? "SAMPLE RESERVATION" : hasPasses ? "SAMPLE PASS PREVIEW" : "SAMPLE ORDER CONFIRMED"}`}
              </h2>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#FFB347] uppercase">
                {confirmedDeadline
                  ? "Demo only: no ticket is held and no payment or reminder is sent."
                  : "DEMO: no payment is taken · Demo only, no real payment · Nothing stored"}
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

              <OrderLines lines={orderLines} />
              <p className="flex justify-between border-t border-white/10 pt-2 font-semibold">
                <span className="text-[#7E90A8] uppercase">Total</span>
                <span className="text-[#FFB347]">{formattedTotal}</span>
              </p>
                  {confirmedDeadline && (
                    <>
                      <p className="flex justify-between border-t border-white/10 pt-1.5">
                        <span className="text-[#7E90A8] uppercase">Pay by</span>
                        <span className="font-bold text-[#2EE6D6]">
                          {confirmedDeadline.payByFormatted}
                        </span>
                      </p>
                      {confirmedDeadline.cappedToEventDate && (
                        <p className="text-[11px] text-[#FFB347]">
                          Deadline set to the event date because {RESERVATION_DAYS} days would fall on or after it.
                        </p>
                      )}
                      <p className="text-[11px] text-[#B6C4D8]">
                        Unpaid reservations are released after the deadline [POLICY TBC]
                      </p>
                      <p className="text-[11px] text-[#7E90A8]">
                        [PAYMENT INSTRUCTIONS TBC]
                      </p>
                    </>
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
    </>
  );
}

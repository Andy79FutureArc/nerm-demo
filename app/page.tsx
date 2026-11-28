"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import BackgroundLayers from "@/components/BackgroundLayers";
import ScrollCanvas from "@/components/ScrollCanvas";
import Nav from "@/components/Nav";
import StickyCTA from "@/components/StickyCTA";
import SpeedometerHUD from "@/components/SpeedometerHUD";
import CheckoutModal from "@/components/CheckoutModal";
import { CartProvider, useCart } from "@/components/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import Hero from "@/components/sections/Hero";
import Festival from "@/components/sections/Festival";
import Experiences from "@/components/sections/Experiences";
import Routes from "@/components/sections/Routes";
import Camp from "@/components/sections/Camp";
import Tickets from "@/components/sections/Tickets";
import Info from "@/components/sections/Info";
import type { TicketTier } from "@/lib/constants";

function PageContent() {
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null);
  const {
    lines,
    totalInr,
    clearCart,
    closeDrawer,
    merchCheckoutOpen,
    closeMerchCheckout,
  } = useCart();

  const handleCloseModal = () => {
    setSelectedTier(null);
    closeMerchCheckout();
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#070B14] text-[#F5F7FA]">
      <BackgroundLayers />
      <ScrollCanvas />
      <div className="grain-overlay" aria-hidden="true" />

      <Nav />
      <StickyCTA />
      <SpeedometerHUD />

      <div className="relative z-10">
        <Hero />
        <Festival />
        <Experiences />
        <Routes />
        <Camp />
        <Tickets
          onBuyPass={(tier) => {
            closeMerchCheckout();
            setSelectedTier(tier);
          }}
        />
        <Info />
      </div>

      <CartDrawer />

      <CheckoutModal
        tier={selectedTier}
        merchMode={merchCheckoutOpen && !selectedTier}
        merchLines={lines}
        merchTotalInr={totalInr}
        onMerchSuccess={() => {
          clearCart();
          closeDrawer();
        }}
        onClose={handleCloseModal}
      />
    </main>
  );
}

export default function Home() {
  return (
    <SmoothScroll>
      <CartProvider>
        <PageContent />
      </CartProvider>
    </SmoothScroll>
  );
}

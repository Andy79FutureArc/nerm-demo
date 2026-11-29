"use client";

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

function PageContent() {
  const {
    lines,
    totalInr,
    clearCart,
    closeDrawer,
    checkoutOpen,
    closeCheckout,
  } = useCart();

  const handleCloseModal = () => {
    closeCheckout();
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-[#070B14] text-[#F5F7FA]">
      <BackgroundLayers />
      <ScrollCanvas />
      <div className="background-dimmer" aria-hidden="true" />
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
        <Tickets />
        <Info />
      </div>

      <CartDrawer />

      {checkoutOpen && <CheckoutModal
        lines={lines}
        totalInr={totalInr}
        onSuccess={() => {
          clearCart();
          closeDrawer();
        }}
        onClose={handleCloseModal}
      />}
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

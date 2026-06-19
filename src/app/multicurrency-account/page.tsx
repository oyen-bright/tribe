import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/multicurrency/Hero";
import CurrencyGrid from "@/components/multicurrency/CurrencyGrid";
import Features from "@/components/multicurrency/Features";
import CallToAction from "@/components/multicurrency/CallToAction";

export const metadata: Metadata = {
  title: "Multicurrency Account",
  description:
    "Hold, send, and receive money in multiple currencies with one account.",
};

export default function MulticurrencyAccountPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <CurrencyGrid />
        <Features />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import PressLogos from "@/components/home/PressLogos";
import SendMoneySection from "@/components/home/SendMoneySection";
import FeatureHighlights from "@/components/home/FeatureHighlights";
import MulticurrencySection from "@/components/home/MulticurrencySection";
import CardFeatureSection from "@/components/home/CardFeatureSection";
import MobileAppSection from "@/components/home/MobileAppSection";
import CustomerStories from "@/components/home/CustomerStories";
import SignUpSection from "@/components/home/SignUpSection";
import FaqSection from "@/components/home/FaqSection";
import InfoFeatureSection from "@/components/home/InfoFeatureSection";
import GlobalCoverageSection from "@/components/home/GlobalCoverageSection";
import CtaSection from "@/components/home/CtaSection";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <PressLogos />
        <SendMoneySection />
        <FeatureHighlights />
        <MulticurrencySection />
        <CardFeatureSection />
        <MobileAppSection />
        <CustomerStories />
        <SignUpSection />
        <InfoFeatureSection />
        <GlobalCoverageSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}

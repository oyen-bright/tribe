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
import InfoFeatureSection from "@/components/home/InfoFeatureSection";
import CountryCoverage from "@/components/shared/CountryCoverage";
import FaqAccordion from "@/components/shared/FaqAccordion";
import CtaBanner from "@/components/shared/CtaBanner";

const faqItems = [
  {
    question: "How do I register for a 3ribe personal account?",
    answer:
      "To get started opening a personal account, just click 'Register'. Signing up is easy, we'll need some basic identification documents so that we can electronically verify your identity. This is to comply with standard regulatory requirements in each territory that we operate in.",
  },
  {
    question: "Is my money safe and secure?",
    answer:
      "Yes. Your funds are safeguarded in regulated accounts and protected with bank-grade encryption and fraud monitoring at every step.",
  },
  {
    question: "How can I exchange currencies with 3ribe?",
    answer:
      "Convert between any of your supported currency balances instantly, at the real mid-market rate, directly from the app.",
  },
  {
    question: "How long do International transfers take?",
    answer:
      "Most transfers complete within minutes. Some destinations may take up to one business day depending on local banking rails.",
  },
  {
    question: "How do I add money to my 3ribe balance?",
    answer:
      "You can top up your balance via bank transfer, card, or by receiving payments directly into your local account details.",
  },
];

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
        <CountryCoverage />
        <FaqAccordion items={faqItems} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

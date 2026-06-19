import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/multicurrency/Hero";
import Features from "@/components/multicurrency/Features";
import RegisterSection from "@/components/multicurrency/RegisterSection";
import CountryCoverage from "@/components/shared/CountryCoverage";
import FaqAccordion from "@/components/shared/FaqAccordion";
import CtaBanner from "@/components/shared/CtaBanner";

export const metadata: Metadata = {
  title: "Multi-currency account | 3ribe",
  description:
    "One account for all your global currencies. 150+ countries, 35+ currencies.",
};

const faqItems = [
  {
    question: "How do I register for a 3ribe personal account?",
    answer:
      "It's quick and simple to register for a 3ribe account. To get started opening a personal account, just click 'Register'. Signing up is easy, we'll need some basic identification documents so that we can electronically verify your identity. This is to comply with standard regulatory requirements in each territory that we operate in.",
  },
  {
    question: "Is my money safe and secure?",
    answer:
      "Yes, your funds are safeguarded in regulated accounts and protected with bank-grade encryption and fraud monitoring.",
  },
  {
    question: "How can I exchange currencies with 3ribe?",
    answer:
      "You can convert between any of your supported currency balances instantly at the real mid-market rate, directly from the app.",
  },
  {
    question: "How long do International transfers take?",
    answer:
      "Most transfers complete within minutes. Some destinations may take up to one business day.",
  },
  {
    question: "How do I add money to my 3ribe balance?",
    answer:
      "Top up your balance via bank transfer, card, or by receiving payments directly into your local account details.",
  },
];

export default function MulticurrencyAccountPage() {
  return (
    <>
      <Header dark />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Features />
        <RegisterSection />
        <CountryCoverage />
        <FaqAccordion items={faqItems} />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

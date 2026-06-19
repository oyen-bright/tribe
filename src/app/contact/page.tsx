import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactHero from "@/components/contact/ContactHero";
import PhoneSupportGrid from "@/components/contact/PhoneSupportGrid";
import CtaBanner from "@/components/shared/CtaBanner";

export const metadata: Metadata = {
  title: "Contact us | 3ribe",
  description:
    "Tell us a bit about yourself, and we'll tell you a lot more about us.",
};

export default function ContactPage() {
  return (
    <>
      <Header dark />
      <main className="flex flex-1 flex-col">
        <ContactHero />
        <PhoneSupportGrid />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

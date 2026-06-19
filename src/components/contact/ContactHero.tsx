import ContactForm from "@/components/contact/ContactForm";
import ContactInfoCard from "@/components/contact/ContactInfoCard";
import { HelpCircleIcon } from "@/components/icons/Icons";

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "X", href: "https://x.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export default function ContactHero() {
  return (
    <section className="bg-[#190a33] py-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight text-white">
            Contact us
          </h1>
          <p className="mt-4 max-w-sm text-white/60">
            Tell us a bit about yourself, and we&apos;ll tell you a lot more
            about us.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <ContactInfoCard
              title="Have a questions?"
              description="Find the answers to frequently asked questions here."
              icon={<HelpCircleIcon className="h-5 w-5" />}
            />
            <ContactInfoCard
              title="3ribe Blog"
              description="Keep up with the latest news and trends."
              icon={<HelpCircleIcon className="h-5 w-5" />}
            />
          </div>

          <p className="mt-8 text-sm text-white/50">Follow us</p>
          <div className="mt-3 flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              >
                <span className="text-xs font-semibold">{social.label[0]}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

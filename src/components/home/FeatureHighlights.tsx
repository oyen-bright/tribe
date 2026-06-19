import Link from "next/link";
import { ArrowRightIcon, ChartIcon, GlobeIcon, ShieldIcon, CheckIcon } from "@/components/icons/Icons";

const features = [
  {
    icon: ChartIcon,
    title: "Fast, reliable transfers",
    description: "Money arrives in minutes, with real-time tracking.",
  },
  {
    icon: GlobeIcon,
    title: "Global coverage",
    description: "Send and receive money across 150+ countries.",
  },
  {
    icon: CheckIcon,
    title: "Competitive FX rates",
    description: "Convert currencies at the real mid-market rate.",
  },
  {
    icon: ShieldIcon,
    title: "Secure & compliant",
    description: "Built with bank-grade encryption and fraud monitoring.",
  },
];

export default function FeatureHighlights() {
  return (
    <section className="bg-[#f4f3f7] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-semibold text-[#ec4ea0]">Why 3ribe</p>
            <h2 className="mt-2 max-w-md text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
              Built for modern global payments
            </h2>
            <p className="mt-3 max-w-md text-[#190a33]/60">
              A unified platform for cross-border transfers, business
              finance, and trusted compliance.
            </p>
          </div>
          <Link
            href="/sign-up"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#190a33] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2c1854]"
          >
            Create account
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="text-center sm:text-left">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#ec4ea0]/10 text-[#ec4ea0] sm:mx-0">
                <feature.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[#190a33]">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-[#190a33]/55">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/Icons";

const checkItems = ["Multiple Currencies", "Travel Anywhere", "No Hidden Fees"];

export default function CardFeatureSection() {
  return (
    <section className="bg-[#190a33] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#ec4ea0]">3ribe Card</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              The Ultimate Card Experience Across Borders
            </h2>

            <ul className="mt-7 space-y-4">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 text-[#ec4ea0]" />
                  <span className="text-sm font-medium text-white/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/sign-up"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              Learn more
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex justify-center">
            <div className="relative h-64 w-[22rem] rounded-2xl bg-gradient-to-br from-[#ec4ea0] to-[#2c1854] p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="h-8 w-11 rounded-md bg-white/30" />
                <span className="text-sm font-semibold tracking-widest opacity-80">
                  3ribe
                </span>
              </div>
              <p className="mt-12 text-lg font-medium tracking-[0.3em]">
                •••• •••• •••• 4242
              </p>
              <div className="mt-6 flex items-center justify-between text-xs opacity-80">
                <span>Card holder</span>
                <span>Expires 09/29</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

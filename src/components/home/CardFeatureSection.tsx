import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/Icons";

const checkItems = [
  "Use anywhere Mastercard is accepted",
  "Freeze and unfreeze instantly",
  "Set spending limits per card",
];

export default function CardFeatureSection() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div className="order-2 flex justify-center lg:order-1">
            <div className="relative h-64 w-[26rem] rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="h-8 w-11 rounded-md bg-amber-300/90" />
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

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              A card built for spending abroad
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Pay in the local currency wherever you are with zero foreign
              transaction fees and full control from the app.
            </p>

            <ul className="mt-8 space-y-4">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckIcon className="h-6 w-6 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/sign-up"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Order your card
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

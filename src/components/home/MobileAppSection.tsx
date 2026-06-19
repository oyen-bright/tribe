import { CheckIcon, PaperPlaneIcon } from "@/components/icons/Icons";

const checkItems = [
  "Send money internationally",
  "Manage expenses and budgets",
  "Hold multiple currencies",
  "Bill payments and reminders",
];

export default function MobileAppSection() {
  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#ec4ea0]">3ribe App</p>
            <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
              One platform for all your global transactions
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-[#190a33]/60">
              Send money, manage payments, manage currencies, and monitor
              transactions — all from a single platform.
            </p>

            <ul className="mt-7 space-y-3">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 text-[#ec4ea0]" />
                  <span className="text-sm font-medium text-[#190a33]/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-xl border border-[#190a33]/15 px-5 py-3 text-sm font-medium text-[#190a33]">
                App Store
              </span>
              <span className="flex items-center gap-2 rounded-xl border border-[#190a33]/15 px-5 py-3 text-sm font-medium text-[#190a33]">
                Google Play
              </span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#ec4ea0]/10 text-[#ec4ea0]">
              <PaperPlaneIcon className="h-9 w-9" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

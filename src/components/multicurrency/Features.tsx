import { CheckIcon } from "@/components/icons/Icons";

const features = [
  {
    title: "Manage your finances globally",
    description:
      "Access your account online, track balances, and move money across currencies effectively.",
  },
  {
    title: "Avoid unnecessary conversion costs",
    description:
      "Hold funds in different currencies and convert only when needed at competitive rates.",
  },
  {
    title: "Secure and compliant infrastructure",
    description:
      "Your funds are protected with advanced security, encryption, and regulatory compliance.",
  },
];

const floatingCards = [
  { code: "USD", amount: "1,799.00", className: "left-0 top-4" },
  { code: "SEK", amount: "10,280.00", className: "right-0 top-0" },
  { code: "PHP", amount: "950.00", className: "left-8 bottom-6" },
  { code: "GBP", amount: "1,820.00", className: "right-4 bottom-0" },
];

export default function Features() {
  return (
    <section className="bg-[#190a33] px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-[#ec4ea0]">3ribe</p>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Multi-currency accounts with global flexibility
            </h2>

            <ul className="mt-8 space-y-6">
              {features.map((feature) => (
                <li key={feature.title} className="flex gap-3">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#ec4ea0]" />
                  <div>
                    <p className="font-semibold text-white">{feature.title}</p>
                    <p className="mt-1 text-sm leading-6 text-white/55">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex h-72 items-center justify-center">
            <div className="h-56 w-56 rounded-full bg-[radial-gradient(circle,_rgba(236,78,160,0.25)_0%,_transparent_70%)]" />
            {floatingCards.map((card) => (
              <div
                key={card.code}
                className={`absolute flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-left shadow-xl ${card.className}`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ec4ea0]/10 text-xs font-semibold text-[#ec4ea0]">
                  {card.code.slice(0, 2)}
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#190a33]">
                    {card.code}
                  </p>
                  <p className="text-[11px] text-[#190a33]/50">
                    {card.amount}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

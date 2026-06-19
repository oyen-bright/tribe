import { ChartIcon, GlobeIcon, ShieldIcon } from "@/components/icons/Icons";

const features = [
  {
    icon: GlobeIcon,
    title: "Global coverage",
    description:
      "Hold, send and receive money in over 30 currencies, wherever your business takes you.",
  },
  {
    icon: ChartIcon,
    title: "Reporting and data",
    description:
      "Track every transaction in real time with detailed statements and exportable reports.",
  },
  {
    icon: ShieldIcon,
    title: "Secured and trusted",
    description:
      "Bank-grade encryption and fraud monitoring keep your money and data protected.",
  },
];

export default function FeatureHighlights() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to manage your money globally
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl bg-white p-8 text-center shadow-sm shadow-slate-100"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <feature.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

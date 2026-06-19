const features = [
  {
    title: "Real exchange rates",
    description:
      "Convert between currencies at the mid-market rate with no markup, so you always know what you're paying.",
  },
  {
    title: "Local account details",
    description:
      "Get account numbers and routing details in major currencies to receive payments like a local.",
  },
  {
    title: "Spend anywhere",
    description:
      "Use your card to spend in any supported currency and we'll automatically convert at the best rate.",
  },
  {
    title: "Instant transfers",
    description:
      "Move money between your currency balances instantly, with no waiting and no surprise fees.",
  },
];

export default function Features() {
  return (
    <section className="bg-zinc-50 px-6 py-20 dark:bg-black">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Built for how money moves today
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Everything you need to manage money across borders, in one
            simple account.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                {feature.title}
              </h3>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

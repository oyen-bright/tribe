const stories = [
  {
    name: "Amara Okafor",
    role: "Freelance designer, Lagos",
    quote:
      "3ribe lets me get paid by clients abroad and convert to naira the same day, without losing money on fees.",
  },
  {
    name: "James Carter",
    role: "Founder, Asana partner team",
    quote:
      "We moved our whole team's expense cards onto 3ribe. Reporting alone saved us hours every month.",
  },
  {
    name: "Maria Lopez",
    role: "Operations lead, Uber driver network",
    quote:
      "Sending payouts across three countries used to take days. With 3ribe it's instant.",
  },
];

export default function CustomerStories() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Loved by people and businesses worldwide
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="flex flex-col justify-between rounded-2xl bg-white p-7 shadow-sm shadow-slate-100"
            >
              <blockquote className="text-sm leading-7 text-slate-600">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                  {story.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {story.name}
                  </p>
                  <p className="text-xs text-slate-500">{story.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

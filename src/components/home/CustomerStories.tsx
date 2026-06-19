import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

const stories = [
  {
    name: "Uber",
    gradient: "from-fuchsia-500 to-emerald-400",
    quote: "Uber optimized the entire driver and business cash flow process using 3ribe as their multi-currency partner.",
  },
  {
    name: "WeBuildCars",
    gradient: "from-sky-500 to-rose-400",
    quote: "WeBuildCars saw a 4% increase in authorization rates after switching to 3ribe.",
  },
  {
    name: "Asana",
    gradient: "from-amber-400 to-rose-500",
    quote: "Asana chose 3ribe to scale up its subscriptions globally without friction.",
  },
];

export default function CustomerStories() {
  return (
    <section className="bg-[#f4f3f7] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-[#ec4ea0]">
              Business stories
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
              Customer success is our success
            </h2>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-sm text-[#190a33]/40">1/4</span>
            <button
              type="button"
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#190a33]/15 text-[#190a33]"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#190a33]/15 text-[#190a33]"
            >
              ›
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="overflow-hidden rounded-2xl bg-white shadow-sm shadow-black/5"
            >
              <div className={`h-28 bg-gradient-to-br ${story.gradient}`} />
              <div className="p-6">
                <p className="text-sm font-semibold text-[#190a33]">
                  {story.name}
                </p>
                <blockquote className="mt-2 text-sm leading-6 text-[#190a33]/60">
                  {story.quote}
                </blockquote>
                <Link
                  href="/stories"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#190a33]"
                >
                  Read story
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

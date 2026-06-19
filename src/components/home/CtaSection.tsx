import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function CtaSection() {
  return (
    <section className="bg-indigo-600 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to bank without borders?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-indigo-100">
          Join thousands of people and businesses already managing their
          money globally with 3ribe.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
          >
            Create your free account
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
          >
            Talk to sales
          </Link>
        </div>
      </div>
    </section>
  );
}

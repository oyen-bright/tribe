import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function InfoFeatureSection() {
  return (
    <section className="bg-[#190a33] py-16 text-center">
      <div className="mx-auto max-w-2xl px-5">
        <p className="text-sm font-medium text-[#ec4ea0]">Transition</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Get a Zero-fee on your first transfer
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-white/60">
          Take advantage of a great introductory rate and see just how much
          you can save when you transfer with 3ribe.
        </p>
        <Link
          href="/sign-up"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white"
        >
          Register now to get started
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

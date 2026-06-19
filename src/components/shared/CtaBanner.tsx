import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function CtaBanner() {
  return (
    <section className="bg-[#190a33] py-20 text-center">
      <div className="mx-auto max-w-2xl px-5">
        <p className="text-sm font-medium text-[#ec4ea0] underline underline-offset-4">
          Ready to get started?
        </p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
          Set up and Save money on your transfers with 3ribe
        </h2>
        <Link
          href="/sign-up"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
        >
          Get started now
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

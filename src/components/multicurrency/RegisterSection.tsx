"use client";

import { ArrowRightIcon, ChevronDownIcon } from "@/components/icons/Icons";

const steps = [
  { title: "Create your account", description: "Sign-up and provide your basic information." },
  { title: "Verify your identity", description: "We'll need some identification documents so that we can verify your identity." },
  { title: "Start transacting", description: "Begin sending, receiving, and converting money globally." },
];

export default function RegisterSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div className="rounded-3xl border border-[#190a33]/10 bg-[#f4f3f7] p-8 shadow-sm">
          <h3 className="text-lg font-semibold text-[#190a33]">
            Create your 3ribe account
          </h3>
          <p className="mt-1 text-sm text-[#190a33]/50">
            Already have an account?{" "}
            <a href="/sign-in" className="font-semibold text-[#ec4ea0]">
              Log in
            </a>
          </p>

          <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-full bg-[#ec4ea0]/10 px-4 py-2 text-sm font-semibold text-[#ec4ea0]"
              >
                Personal
              </button>
              <button
                type="button"
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#190a33]/60 ring-1 ring-[#190a33]/10"
              >
                Business
              </button>
            </div>
            <input
              type="text"
              placeholder="What's your full name"
              className="h-11 w-full rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/40 focus:outline-none"
            />
            <input
              type="email"
              placeholder="you@example.com"
              className="h-11 w-full rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/40 focus:outline-none"
            />
            <input
              type="password"
              placeholder="Enter your password"
              className="h-11 w-full rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/40 focus:outline-none"
            />
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#ec4ea0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
            >
              Register
            </button>
          </form>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#ec4ea0]">
            How to get started
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
            Register for a Multi-currency account is easy
          </h2>

          <ol className="mt-8 space-y-3">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl bg-[#f4f3f7] p-5"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="flex items-center gap-3 font-semibold text-[#190a33]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#190a33] text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    {step.title}
                  </span>
                  <ChevronDownIcon className="h-4 w-4 shrink-0 text-[#190a33]/40" />
                </button>
                <p className="mt-2 pl-10 text-sm text-[#190a33]/55">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <a
            href="/sign-up"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
          >
            Get started now
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowRightIcon } from "@/components/icons/Icons";

const steps = [
  { title: "Create your account", description: "Sign up and provide your basic information." },
  { title: "Complete verification", description: "We'll need some identification documents to verify your identity." },
  { title: "Start transacting", description: "Begin sending, receiving, and converting money globally." },
];

export default function SignUpSection() {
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
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                placeholder="What's your full name"
                className="h-11 rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/40 focus:outline-none"
              />
              <input
                type="email"
                placeholder="you@example.com"
                className="h-11 rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/40 focus:outline-none"
              />
            </div>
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
            It&apos;s simple to start using 3ribe
          </h2>

          <ol className="mt-8 space-y-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-2xl bg-[#f4f3f7] p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#190a33] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-[#190a33]">{step.title}</p>
                  <p className="mt-1 text-sm text-[#190a33]/55">
                    {step.description}
                  </p>
                </div>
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

"use client";

import { ArrowRightIcon, MailIcon } from "@/components/icons/Icons";

export default function SignUpSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 sm:p-12">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create your free account
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              It takes less than 5 minutes to get started.
            </p>
          </div>

          <form className="mt-8 space-y-4" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <MailIcon className="h-5 w-5 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Create account
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            By signing up you agree to our{" "}
            <a href="/terms" className="font-medium text-slate-600 hover:text-slate-900">
              Terms &amp; Policies
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

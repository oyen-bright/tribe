"use client";

import { useState } from "react";
import { ChevronDownIcon, HelpCircleIcon } from "@/components/icons/Icons";

const faqs = [
  {
    question: "What currencies can I hold with 3ribe?",
    answer:
      "You can hold and manage USD, EUR, GBP, NGN and more in a single account, converting between them instantly.",
  },
  {
    question: "Are there any monthly fees?",
    answer:
      "No. Opening and maintaining a 3ribe account is free, with transparent pricing on transfers and conversions.",
  },
  {
    question: "How long do international transfers take?",
    answer:
      "Most transfers complete within minutes. Some destinations may take up to one business day.",
  },
  {
    question: "Is my money protected?",
    answer:
      "Yes. Funds are safeguarded in regulated accounts and protected with bank-grade security and fraud monitoring.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-slate-500">
            Can&apos;t find what you&apos;re looking for? Reach out to our
            support team.
          </p>
        </div>

        <dl className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-100 bg-white px-6 py-5"
              >
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="flex items-center gap-3 text-sm font-semibold text-slate-900">
                      <HelpCircleIcon className="h-5 w-5 shrink-0 text-indigo-600" />
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </dt>
                {isOpen && (
                  <dd className="mt-3 pl-8 text-sm leading-6 text-slate-500">
                    {faq.answer}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

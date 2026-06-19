"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, HelpCircleIcon, ArrowRightIcon } from "@/components/icons/Icons";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqAccordionProps = {
  items: FaqItem[];
};

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-semibold text-[#ec4ea0]">How to help</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
            Common questions
          </h2>
          <p className="mt-4 text-[#190a33]/60">
            Find the answers to frequently asked questions here.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#190a33]/60">
            <HelpCircleIcon className="h-5 w-5" />
            Need further support?
          </div>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
          >
            Contact us
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="divide-y divide-[#190a33]/10 border-t border-[#190a33]/10">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-[#190a33]">
                    {item.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ec4ea0]/10 text-[#ec4ea0]">
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p className="-mt-2 max-w-xl pb-5 text-sm leading-6 text-[#190a33]/60">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

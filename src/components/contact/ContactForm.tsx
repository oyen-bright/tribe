"use client";

import { useState, type FormEvent } from "react";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  product: "Personal" | "Business";
  message: string;
}

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  product: "Personal",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Contact form submitted:", form);
    setSubmitted(true);
    setForm(initialState);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#f4f3f7] p-8 text-center">
        <h3 className="text-xl font-semibold text-[#190a33]">Thank you!</h3>
        <p className="mt-2 text-[#190a33]/60">
          We&apos;ve received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#190a33] px-6 text-sm font-medium text-white transition-colors hover:bg-[#2c1854]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="firstName" className="text-sm font-medium text-[#190a33]/70">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={form.firstName}
            onChange={handleChange}
            placeholder="John"
            className="h-11 rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/35 outline-none transition-colors focus:border-[#190a33]"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="lastName" className="text-sm font-medium text-[#190a33]/70">
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={form.lastName}
            onChange={handleChange}
            placeholder="Doe"
            className="h-11 rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/35 outline-none transition-colors focus:border-[#190a33]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-[#190a33]/70">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="h-11 rounded-lg border border-[#190a33]/15 bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/35 outline-none transition-colors focus:border-[#190a33]"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-sm font-medium text-[#190a33]/70">
          Phone number
        </label>
        <div className="flex items-stretch overflow-hidden rounded-lg border border-[#190a33]/15">
          <span className="flex items-center gap-1 border-r border-[#190a33]/15 bg-[#f4f3f7] px-3 text-sm text-[#190a33]/70">
            US
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className="h-11 w-full bg-white px-4 text-sm text-[#190a33] placeholder:text-[#190a33]/35 outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium text-[#190a33]/70">
          Which products are you considering?
        </span>
        <div className="flex gap-3">
          {(["Personal", "Business"] as const).map((option) => (
            <label
              key={option}
              className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium ${
                form.product === option
                  ? "border-[#ec4ea0] bg-[#ec4ea0]/10 text-[#ec4ea0]"
                  : "border-[#190a33]/15 text-[#190a33]/60"
              }`}
            >
              <input
                type="radio"
                name="product"
                value={option}
                checked={form.product === option}
                onChange={() => setForm((prev) => ({ ...prev, product: option }))}
                className="accent-[#ec4ea0]"
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-[#190a33]/70">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Your message here..."
          className="resize-none rounded-lg border border-[#190a33]/15 bg-white px-4 py-3 text-sm text-[#190a33] placeholder:text-[#190a33]/35 outline-none transition-colors focus:border-[#190a33]"
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-[#ec4ea0] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
      >
        Submit
      </button>
    </form>
  );
}

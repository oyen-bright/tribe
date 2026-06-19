import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfoCard from "@/components/contact/ContactInfoCard";

export const metadata: Metadata = {
  title: "Contact us | 3ribe",
  description:
    "Get in touch with the 3ribe team. We'd love to hear from you and answer any questions you may have.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col bg-white">
      <section className="border-b border-zinc-100 bg-zinc-50">
        <div className="mx-auto w-full max-w-5xl px-6 py-20 text-center sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            Contact us
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            We&apos;d love to hear from you
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-zinc-600">
            Whether you have a question about features, pricing, or anything
            else, our team is ready to answer all your questions.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-zinc-950">
                Get in touch
              </h2>
              <p className="mt-2 text-zinc-600">
                Fill out the form and our team will get back to you within one
                business day.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ContactInfoCard
                title="Email us"
                description="Our friendly team is here to help."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0-.621.504-1.125 1.125-1.125h17.25c.621 0 1.125.504 1.125 1.125v10.5c0 .621-.504 1.125-1.125 1.125H3.375A1.125 1.125 0 0 1 2.25 17.25V6.75Zm1.5.4 7.65 5.353a1.5 1.5 0 0 0 1.713 0L20.25 7.15"
                    />
                  </svg>
                }
              />
              <ContactInfoCard
                title="Call us"
                description="Mon-Fri from 9am to 5pm."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a1.5 1.5 0 0 0 1.5-1.5v-2.379a1.5 1.5 0 0 0-.948-1.394l-4.5-1.8a1.5 1.5 0 0 0-1.652.328l-.781.781a11.25 11.25 0 0 1-5.654-5.654l.781-.781a1.5 1.5 0 0 0 .328-1.652l-1.8-4.5A1.5 1.5 0 0 0 4.629 2.25H2.25a1.5 1.5 0 0 0-1.5 1.5v3Z"
                    />
                  </svg>
                }
              />
              <ContactInfoCard
                title="Visit us"
                description="Come say hello at our office."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                    />
                  </svg>
                }
              />
              <ContactInfoCard
                title="Live chat"
                description="Chat with our support team."
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
                    />
                  </svg>
                }
              />
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}

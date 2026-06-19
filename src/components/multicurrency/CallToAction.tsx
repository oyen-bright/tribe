export default function CallToAction() {
  return (
    <section
      id="get-started"
      className="bg-zinc-950 px-6 py-20 dark:bg-zinc-900"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Open your multicurrency account today
        </h2>
        <p className="max-w-xl text-lg text-zinc-300">
          It takes minutes to sign up. No monthly fees, no minimum balance,
          and no hidden charges.
        </p>
        <a
          href="#"
          className="flex h-12 items-center justify-center rounded-full bg-white px-8 text-base font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          Get started for free
        </a>
      </div>
    </section>
  );
}

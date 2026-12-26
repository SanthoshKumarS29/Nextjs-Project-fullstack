export default function AboutCTA() {
  return (
    <section className="bg-black py-16 text-white sm:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.16em] text-white/60">
            The next chapter
          </p>
          <h2 className="text-[34px] font-normal leading-[1.12] sm:text-[44px]">
            Have a good question? We&apos;re listening.
          </h2>
        </div>
        <a
          href="/contact"
          className="inline-flex min-h-11 w-fit items-center gap-3 rounded-lg bg-white px-5 text-[14px] font-medium text-black transition-colors hover:bg-[#eaeaea]"
        >
          Start a conversation
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
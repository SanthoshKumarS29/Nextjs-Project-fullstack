export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-155 items-end overflow-hidden bg-[#1f1f1f] pt-24 sm:min-h-175">
      <div
        role="img"
        aria-label="Studio team sharing ideas around a table"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85)",
        }}
      />
      <div className="absolute inset-0 -z-10 bg-black/55" />
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="max-w-4xl">
          <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.18em] text-white/75">
            Independent creative studio · Est. 2016
          </p>
          <h1 className="max-w-4xl text-[44px] font-normal leading-[1.04] text-white sm:text-[64px] lg:text-[76px]">
            Good work starts with seeing things differently.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-white/80 sm:text-[18px]">
            We bring strategy, design, and technology together to help ambitious
            teams make their next move with confidence.
          </p>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 hidden border-l border-t border-white/30 px-8 py-6 text-[12px] uppercase tracking-[0.16em] text-white/75 md:block">
        Thoughtful by design
      </div>
    </section>
  );
}
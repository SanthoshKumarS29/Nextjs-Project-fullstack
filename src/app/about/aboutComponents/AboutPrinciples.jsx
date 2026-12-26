const principles = [
  {
    number: "01",
    title: "Start with people",
    description:
      "The best outcomes begin with listening. We make space for real needs, honest questions, and perspectives beyond our own.",
  },
  {
    number: "02",
    title: "Make the complex clear",
    description:
      "We find the signal in the noise, then shape it into experiences that are intuitive, useful, and easy to trust.",
  },
  {
    number: "03",
    title: "Care about the details",
    description:
      "From the first sketch to the final interaction, we bring intention to every decision and craft to every finish.",
  },
];

export default function AboutPrinciples() {
  return (
    <section className="bg-[#f5f5f5] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.16em] text-[#6c6c6c]">
            What guides us
          </p>
          <h2 className="text-[34px] font-normal leading-[1.12] text-black sm:text-[44px]">
            Good principles make better work.
          </h2>
        </div>
        <div className="grid border-t border-[#d9d9d9] md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="border-b border-[#d9d9d9] py-7 md:border-b-0 md:border-r md:px-7 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="mb-10 text-[13px] text-[#6c6c6c]">{principle.number}</p>
              <h3 className="mb-3 text-[20px] font-medium text-black">
                {principle.title}
              </h3>
              <p className="max-w-sm text-[14px] leading-[1.7] text-[#575757]">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
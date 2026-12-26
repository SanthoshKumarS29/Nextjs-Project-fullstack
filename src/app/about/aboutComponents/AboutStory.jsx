export default function AboutStory() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-8">
        <div>
          <p className="mb-4 text-[13px] font-medium uppercase tracking-[0.16em] text-[#6c6c6c]">
            A little about us
          </p>
          <h2 className="text-[34px] font-normal leading-[1.12] text-black sm:text-[44px]">
            Small enough to care. Curious enough to keep asking.
          </h2>
        </div>
        <div className="max-w-2xl space-y-5 text-[16px] leading-[1.8] text-[#575757]">
          <p>
            We started in 2016 with a simple idea: digital work should feel
            clear, considered, and genuinely useful. Since then, we have grown
            into a close-knit team of designers, developers, and strategists who
            like getting to the heart of a problem before reaching for a screen.
          </p>
          <p>
            Today, we partner with people building what comes next. We listen
            closely, challenge the obvious, and turn complex ideas into brands
            and experiences that feel effortless to use and hard to forget.
          </p>
          <div className="grid grid-cols-2 gap-6 border-t border-[#e4e4e7] pt-7 sm:grid-cols-3">
            <div>
              <p className="text-[30px] font-normal leading-none text-black">08</p>
              <p className="mt-2 text-[13px] text-[#6c6c6c]">Years working together</p>
            </div>
            <div>
              <p className="text-[30px] font-normal leading-none text-black">50+</p>
              <p className="mt-2 text-[13px] text-[#6c6c6c]">Partners along the way</p>
            </div>
            <div>
              <p className="text-[30px] font-normal leading-none text-black">12</p>
              <p className="mt-2 text-[13px] text-[#6c6c6c]">Minds, one studio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
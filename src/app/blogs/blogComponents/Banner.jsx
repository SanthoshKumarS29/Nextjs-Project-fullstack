import Container from "../../homePageComponent/components/Container";

export default function Banner() {
    return (
        <section className="border-b border-[#e4e4e7] pt-16">
            <Container>
                <div className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:py-24">
                    <div>
                        <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.12em] text-[#575757]">
                            Studio journal
                        </p>
                        <h1 className="max-w-3xl text-[42px] font-medium leading-[1.08] sm:text-[56px]">
                            Ideas for making better digital experiences.
                        </h1>
                    </div>
                    <div className="max-w-md lg:justify-self-end">
                        <p className="text-[16px] leading-[1.7] text-[#575757]">
                            Notes from our team on brand, design, technology, and the
                            decisions that turn good digital work into lasting impact.
                        </p>
                        <p className="mt-5 text-[14px] font-medium text-[#2c2c2c]">
                            articles <span className="px-2 text-[#c0c0c0]">/</span> Fresh perspectives, regularly
                        </p>
                    </div>
                </div>
            </Container>
        </section>
    )
}
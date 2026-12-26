import Link from "next/link";

export default function HeroSection({ id, data }) {
    return (
        <section id={id} className="lp-hero">
            <div className="lp-container lp-hero-layout">
                <div className="lp-hero-copy">
                    <p className="lp-kicker lp-hero-kicker" data-hero-item>
                        <span aria-hidden="true" />
                        {data.eyebrow}
                    </p>
                    <h1 className="lp-hero-title" data-hero-item>{data.heading}</h1>
                    <p className="lp-hero-description" data-hero-item>{data.description}</p>
                    <Link className="lp-button" href={data.ctaHref} data-hero-item>
                        {data.ctaText}
                        <span aria-hidden="true">↗</span>
                    </Link>
                </div>

                <div className="lp-brand-art" aria-hidden="true">
                    <div className="lp-art-orbit lp-art-orbit-one" />
                    <div className="lp-art-orbit lp-art-orbit-two" />
                    <div className="lp-art-card">
                        <span className="lp-art-label" />
                        <div className="lp-art-monogram">a<span>.</span></div>
                        <div className="lp-art-baseline"><span /><span /></div>
                    </div>
                    <div className="lp-art-swatch lp-art-swatch-blue" />
                    <div className="lp-art-swatch lp-art-swatch-cream" />
                    <div className="lp-art-swatch lp-art-swatch-orange" />
                </div>
            </div>
        </section>
    );
}
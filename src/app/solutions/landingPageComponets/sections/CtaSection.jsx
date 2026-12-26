import Link from "next/link";

export default function CtaSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-cta">
            <div className="lp-container">
                <div className="lp-cta-panel" data-reveal>
                    <span className="lp-cta-orbit lp-cta-orbit-one" aria-hidden="true" />
                    <span className="lp-cta-orbit lp-cta-orbit-two" aria-hidden="true" />
                    <div className="lp-cta-content">
                        <h2>{data.heading}</h2>
                        <p className="lp-cta-description">{data.description}</p>
                        <Link className="lp-button lp-button-light" href={data.ctaHref}>
                            {data.ctaText}
                            <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                    <span className="lp-cta-mark" aria-hidden="true">✳</span>
                </div>
            </div>
        </section>
    );
}
import Link from "next/link";

export default function ValuePropositionSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-value">
            <div className="lp-container lp-value-layout">
                <div className="lp-value-copy" data-reveal>
                    <h2 className="lp-heading">{data.heading}</h2>
                    <p className="lp-lede">{data.description}</p>
                    {data.ctaText && data.ctaHref && (
                        <Link className="lp-text-link" href={data.ctaHref}>
                            {data.ctaText}
                            <span aria-hidden="true">↗</span>
                        </Link>
                    )}
                </div>

                <ul className="lp-highlight-list" data-reveal-group>
                    {data.highlights.map((highlight, index) => (
                        <li key={highlight} data-reveal-item>
                            <span className="lp-highlight-index">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{highlight}</span>
                            <span className="lp-highlight-mark" aria-hidden="true">↗</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

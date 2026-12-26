export default function FeaturesSection({ id, data, theme }) {
    return (
        <section id={id} className="lp-section lp-features" style={{ color: theme?.textColor }}>
            <div className="lp-container lp-features-layout">
                <div className="lp-features-intro" data-reveal>
                    <h2 className="lp-heading">{data.heading}</h2>
                </div>
                <div className="lp-feature-list" data-reveal-group>
                    {data.items.map((item, index) => (
                        <article className="lp-feature-item" key={item.title} data-reveal-item>
                            <span className="lp-feature-index">{String(index + 1).padStart(2, "0")}</span>
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                            <span aria-hidden="true" className="lp-feature-arrow">↗</span>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
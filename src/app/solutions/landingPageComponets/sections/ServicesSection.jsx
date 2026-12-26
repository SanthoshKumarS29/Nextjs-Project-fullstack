export default function ServicesSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-services">
            <div className="lp-container">
                <div className="lp-section-heading" data-reveal>
                    <h2 className="lp-heading">{data.heading}</h2>
                </div>

                <div className="lp-service-grid" data-reveal-group>
                    {data.items.map((item, index) => (
                        <article className="lp-service-card" key={item.title} data-reveal-item>
                            <span className="lp-card-index">{String(index + 1).padStart(2, "0")}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <span className="lp-card-rule" aria-hidden="true" />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function TestimonialsSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-testimonials">
            <div className="lp-container">
                <div className="lp-section-heading" data-reveal>
                    <h2 className="lp-heading">{data.heading}</h2>
                </div>
                <div className="lp-testimonial-grid" data-reveal-group>
                    {data.items.map((item) => (
                        <figure className="lp-testimonial" key={`${item.name}-${item.role}`} data-reveal-item>
                            <span className="lp-quote-mark" aria-hidden="true">“</span>
                            <blockquote>{item.quote}</blockquote>
                            <figcaption>
                                <span className="lp-avatar" aria-hidden="true">
                                    {item.name.trim().charAt(0)}
                                </span>
                                <span>
                                    <strong>{item.name}</strong>
                                    <span>{item.role}</span>
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

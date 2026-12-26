export default function FaqSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-faq">
            <div className="lp-container lp-faq-layout">
                <div className="lp-faq-intro" data-reveal>
                    <h2 className="lp-heading">{data.heading ?? data.title}</h2>
                </div>
                <div className="lp-faq-list" data-reveal-group>
                    {data.items.map((item) => (
                        <details className="lp-faq-item" key={item.question} data-reveal-item>
                            <summary>
                                <span>{item.question}</span>
                                <span className="lp-faq-icon" aria-hidden="true" />
                            </summary>
                            <p>{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
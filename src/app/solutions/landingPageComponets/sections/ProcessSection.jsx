export default function ProcessSection({ id, data }) {
    return (
        <section id={id} className="lp-section lp-process">
            <div className="lp-container">
                <div className="lp-section-heading lp-process-heading" data-reveal>
                    <h2 className="lp-heading">{data.heading}</h2>
                </div>

                <ol className="lp-process-grid" data-reveal-group>
                    {data.items.map((item) => (
                        <li className="lp-process-step" key={item.step} data-reveal-item>
                            <span className="lp-process-number">{item.step}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
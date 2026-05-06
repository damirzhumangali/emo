import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function WhyHealthAssist({ stats, items }) {
  return (
    <section className="section section--why" id="why" aria-labelledby="why-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Why HealthAssist"
            title={<span id="why-title">Built for trust, speed, and clinical clarity.</span>}
            description="Premium healthcare technology should feel dependable from the first glance to the final recommendation."
          />
        </Reveal>

        <div className="why-layout">
          <div className="why-stats">
            {stats.map((stat, index) => (
              <Reveal className="why-stat" key={stat.label} delay={index * 100}>
                <div className="why-stat__value">
                  {stat.value}
                  {stat.suffix ? <span>{stat.suffix}</span> : null}
                </div>
                <p className="why-stat__label">{stat.label}</p>
              </Reveal>
            ))}
          </div>

          <ul className="why-grid">
            {items.map((item, index) => (
              <Reveal as="li" className="why-card" key={item.number} delay={index * 100}>
                <span className="why-card__mark">{item.number}</span>
                <div className="why-card__content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhyHealthAssist;

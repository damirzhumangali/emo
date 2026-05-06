import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function HowItWorks({ steps }) {
  return (
    <section className="section section--process" id="how-it-works" aria-labelledby="how-it-works-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={<span id="how-it-works-title">Designed for fast, confident clinical flow.</span>}
            description="A four-stage system that turns fragmented medical inputs into guided decisions without losing the human review layer."
          />
        </Reveal>

        <ol className="process-grid">
          {steps.map((step, index) => (
            <Reveal as="li" className="process-card" key={step.number} delay={index * 90}>
              <span className="process-card__number">{step.number}</span>
              <div className="process-card__body">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;

import { useState } from 'react';

import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function PlatformVisual({ variant }) {
  if (variant === 'assistant') {
    return (
      <div className="platform-visual platform-visual--assistant" aria-hidden="true">
        <div className="platform-visual__dot" />
        <div className="platform-visual__chat">
          <span className="platform-visual__bubble platform-visual__bubble--large" />
          <span className="platform-visual__bubble platform-visual__bubble--mid" />
          <span className="platform-visual__bubble platform-visual__bubble--large" />
          <span className="platform-visual__bubble platform-visual__bubble--small" />
        </div>
      </div>
    );
  }

  if (variant === 'history') {
    return (
      <div className="platform-visual platform-visual--history" aria-hidden="true">
        <div className="platform-visual__dot" />
        <div className="platform-visual__timeline">
          {['full', 'wide', 'narrow', 'mid'].map((size, index) => (
            <div className="platform-visual__timeline-row" key={`${size}-${index}`}>
              <span className="platform-visual__timeline-node" />
              <span className={`platform-visual__timeline-line platform-visual__timeline-line--${size}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'analytics') {
    return (
      <div className="platform-visual platform-visual--analytics" aria-hidden="true">
        <div className="platform-visual__dot" />
        <div className="platform-visual__bars">
          {['40%', '65%', '50%', '82%', '58%', '92%'].map((height, index) => (
            <span key={`${height}-${index}`} style={{ '--bar-size': height }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="platform-visual platform-visual--dashboard" aria-hidden="true">
      <div className="platform-visual__dot" />
      <div className="platform-visual__lines">
        <span />
        <span className="platform-visual__line--wide" />
        <span className="platform-visual__line--short" />
        <div className="platform-visual__highlight" />
        <span className="platform-visual__line--mid" />
        <div className="platform-visual__block" />
        <span className="platform-visual__line--wide" />
        <span />
      </div>
    </div>
  );
}

function Platform({ panels }) {
  const [activeId, setActiveId] = useState(panels[0].id);
  const activePanel = panels.find((panel) => panel.id === activeId) ?? panels[0];

  return (
    <section className="section section--platform" id="platform" aria-labelledby="platform-title">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Platform"
            title={<span id="platform-title">One interface. Total clinical clarity.</span>}
            description="A premium operating layer for diagnostics, patient context, and analytics with the restraint of a medical command surface."
          />
        </Reveal>

        <Reveal className="platform-tabs-wrap" delay={90}>
          <div className="platform-tabs" role="tablist" aria-label="Platform views">
            {panels.map((panel) => (
              <button
                className={`platform-tab${panel.id === activeId ? ' platform-tab--active' : ''}`}
                id={`tab-${panel.id}`}
                key={panel.id}
                role="tab"
                type="button"
                aria-selected={panel.id === activeId}
                aria-controls={`panel-${panel.id}`}
                onClick={() => setActiveId(panel.id)}
              >
                {panel.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div
          className="platform-panel"
          id={`panel-${activePanel.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activePanel.id}`}
          key={activePanel.id}
        >
          <div className="platform-panel__copy">
            <h3>{activePanel.title}</h3>
            <p>{activePanel.description}</p>
            <ul className="platform-panel__features">
              {activePanel.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <PlatformVisual variant={activePanel.visual} />
        </div>
      </div>
    </section>
  );
}

export default Platform;

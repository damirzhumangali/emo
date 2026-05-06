function SectionHeading({ eyebrow, title, description, compact = false }) {
  return (
    <div className={`section-heading${compact ? ' section-heading--compact' : ''}`}>
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export default SectionHeading;

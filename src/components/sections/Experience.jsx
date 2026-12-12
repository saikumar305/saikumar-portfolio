import SectionHeading from "../SectionHeading.jsx";

function ExperienceEntry({ entry, initiallyOpen }) {
  const { company, period, title, subtitle, role, location, summary, highlights, result } = entry;

  return (
    <details className="project" open={initiallyOpen}>
      <summary>
        <span className="project-meta">
          <span>{company}</span>
          <span>{period}</span>
        </span>
        <span className="project-title">
          <span>{title}</span>
          {subtitle && <small>{subtitle}</small>}
        </span>
        <span className="project-toggle" aria-hidden="true" />
      </summary>
      <div className="project-body">
        <p className="project-role eyebrow">
          {role}
          {location && <><br />{location}</>}
        </p>
        <div className="project-description">
          <p className="project-lead">{summary}</p>
          {highlights?.length > 0 && (
            <dl className="experience-points">
              {highlights.map(({ label, description }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {result && (
          <div className="project-result">
            <strong>{result.value}</strong>
            <span>{result.description}</span>
          </div>
        )}
      </div>
    </details>
  );
}

export default function Experience({ sectionId, section, entries }) {
  const headingId = `${sectionId}-title`;

  return (
    <section className="work bound" id={sectionId} aria-labelledby={headingId}>
      <SectionHeading id={headingId} section={section} />
      <div className="work-index">
        {entries.map((entry, index) => (
          <ExperienceEntry key={entry.id} entry={entry} initiallyOpen={index === 0} />
        ))}
      </div>
    </section>
  );
}

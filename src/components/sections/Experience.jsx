import { useId, useState } from "react";
import SectionHeading from "../SectionHeading.jsx";

function ExperienceEntry({ entry, initiallyOpen }) {
  const { company, period, title, subtitle, role, location, summary, highlights, result } = entry;
  const [expanded, setExpanded] = useState(initiallyOpen);
  const panelId = useId();
  const titleId = `${panelId}-title`;

  return (
    <article className="project">
      <h3 className="project-heading">
        <button
          className="project-trigger"
          type="button"
          aria-labelledby={titleId}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((wasExpanded) => !wasExpanded)}
        >
          <span className="project-meta">
            <span>{company}</span>
            <span>{period}</span>
          </span>
          <span className="project-title">
            <span id={titleId}>{title}</span>
            {subtitle && <small>{subtitle}</small>}
          </span>
          <span className="project-toggle" aria-hidden="true" />
        </button>
      </h3>
      <div
        className="project-panel"
        id={panelId}
        role="region"
        aria-labelledby={titleId}
        inert={!expanded}
        data-expanded={expanded}
      >
        <div className="project-panel-clip">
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
        </div>
      </div>
    </article>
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

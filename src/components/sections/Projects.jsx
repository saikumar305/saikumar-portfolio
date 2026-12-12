import SectionHeading from "../SectionHeading.jsx";

export default function Projects({ sectionId, section, entries }) {
  const headingId = `${sectionId}-title`;

  return (
    <section className="personal-projects bound" id={sectionId} aria-labelledby={headingId}>
      <SectionHeading id={headingId} section={section} />
      <div className="repository-index">
        {entries.map(({ id, title, technologies, status, description, url, linkLabel }) => {
          const label = linkLabel ?? "View on GitHub";
          return (
            <article className="repository" key={id} aria-labelledby={`project-${id}`}>
              <p className="repository-stack eyebrow">
                {technologies?.join(" · ")}{status && <><br />{status}</>}
              </p>
              <div className="repository-body">
                <h3 id={`project-${id}`}>{title}</h3>
                <p>{description}</p>
              </div>
              {url && (
                <a className="text-link repository-link" href={url} aria-label={`${label}: ${title}`}>
                  {label}
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { Fragment } from "react";

export default function Education({ heading, entries }) {
  if (!entries.length) return null;

  return (
    <section className="education bound" aria-labelledby="education-title">
      <h2 className="eyebrow" id="education-title">{heading}</h2>
      {entries.map(({ id, institution, qualification, location, period }, index) => (
        <Fragment key={id}>
          {index > 0 && <div className="education-divider" aria-hidden="true" />}
          <div><h3>{institution}</h3><p>{qualification}</p></div>
          <p className="eyebrow">{location}<br />{period}</p>
        </Fragment>
      ))}
    </section>
  );
}

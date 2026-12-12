export default function SectionHeading({ id, section, split = false }) {
  const [first, ...rest] = section.heading.split(" ");

  return (
    <div className="section-head">
      <h2 className="section-title" id={id}>
        {first}
        {rest.length > 0 && (
          <>
            {split && <br className="wide-break" />}
            {" "}{rest.join(" ")}
          </>
        )}
        <span>.</span>
      </h2>
      {section.intro && <p>{section.intro}</p>}
    </div>
  );
}

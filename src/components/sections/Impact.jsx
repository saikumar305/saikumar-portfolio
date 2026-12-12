export default function Impact({ metrics }) {
  if (!metrics.length) return null;

  return (
    <section className="impact" aria-label="Selected results">
      <div className={`bound impact-inner${metrics.length === 3 ? "" : " impact-inner-flexible"}`}>
        {metrics.map(({ value, suffix, description }) => (
          <div className="impact-item" key={description}>
            <strong>{value}{suffix && <span>{suffix}</span>}</strong><p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Contact({ sectionId, heading, profile }) {
  const headingId = `${sectionId}-title`;

  return (
    <footer className="contact" id={sectionId} aria-labelledby={headingId}>
      <div className="bound">
        <div className="contact-main">
          <h2 id={headingId}>{heading}<span>.</span></h2>
          <div className="contact-methods"><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
        </div>
        <div className="footer-bar eyebrow">
          <span>{profile.name}</span>
          <div>{profile.socials.map(({ label, url }) => <a key={url} href={url}>{label}</a>)}</div>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

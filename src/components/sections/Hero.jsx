import Orbit from "../orbit/Orbit.jsx";

export default function Hero({ profile, orbitSettings, workId }) {
  const nameLines = profile.nameLines?.length ? profile.nameLines : [profile.name];

  return (
    <section className="hero bound" id="top" aria-labelledby="name">
      <div className="hero-copy">
        <p className="eyebrow hero-role">
          <span aria-hidden="true" />{[profile.currentRole, profile.currentCompany].filter(Boolean).join(" · ")}
        </p>
        <h1 id="name" aria-label={profile.name}>
          {nameLines.map((line, index) => (
            <span key={index}>{line}{index === nameLines.length - 1 && <span className="name-period">.</span>}</span>
          ))}
        </h1>
        <p className="hero-description">{profile.summary}</p>
        <div className="hero-meta">
          <a className="text-link" href={`#${workId}`}>Explore my work <span aria-hidden="true">+</span></a>
          <span className="eyebrow location">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="3.7" stroke="currentColor" />
              <path d="M8 0v4m0 8v4M0 8h4m8 0h4" stroke="currentColor" />
            </svg>
            {profile.location}
          </span>
        </div>
      </div>
      <Orbit labels={profile.illustrationLabels} initials={profile.initials} settings={orbitSettings} />
    </section>
  );
}

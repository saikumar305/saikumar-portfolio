import ThemeToggle from "./ThemeToggle.jsx";
import useCurrentSection from "../hooks/useCurrentSection.js";

export default function Header({ profile, navigation }) {
  const active = useCurrentSection(navigation);

  return (
    <header className="masthead">
      <div className="bound masthead-inner">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span>{profile.initials}</span>
          <i aria-hidden="true" />
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="masthead-actions">
          <ThemeToggle />
          {profile.resume && (
            <a
              className="resume-link"
              href={`${import.meta.env.BASE_URL}${profile.resume.file}`}
              download={profile.resume.downloadName}
              target="_blank"
              rel="noopener"
            >
              <span>Résumé</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}

import { Fragment, useEffect, useState } from "react";
import Orbit from "./Orbit.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import portfolio from "./data/portfolio.json";

const { profile, sections, impact, experience, projects, skills, education } = portfolio;
const navigation = [
  { id: "work", ...sections.experience },
  { id: "projects", ...sections.projects },
  { id: "stack", ...sections.skills },
  { id: "contact", ...sections.contact },
];

function useCurrentSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const destinations = navigation.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function update() {
      frame = 0;
      const guideline = Math.min(260, window.innerHeight * 0.36);
      const atPageEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const index = destinations.findLastIndex((section) => section.getBoundingClientRect().top <= guideline);
      setActive(atPageEnd ? navigation.at(-1).id : (navigation[index]?.id ?? null));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // The browser can process the hash before React has mounted the section.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.getElementById("root"));
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

function Header() {
  const active = useCurrentSection();

  return (
    <header className="masthead">
      <div className="bound masthead-inner">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, home`}>
          <span>{profile.initials}</span><i aria-hidden="true" />
        </a>
        <nav aria-label="Main navigation">
          {navigation.map(({ id, navLabel, heading }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {navLabel ?? heading}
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

function Hero() {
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
          <a className="text-link" href="#work">Explore my work <span aria-hidden="true">+</span></a>
          <span className="eyebrow location">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="3.7" stroke="currentColor" />
              <path d="M8 0v4m0 8v4M0 8h4m8 0h4" stroke="currentColor" />
            </svg>
            {profile.location}
          </span>
        </div>
      </div>
      <Orbit labels={profile.illustrationLabels} />
    </section>
  );
}

function Impact() {
  if (!impact.length) return null;

  return (
    <section className="impact" aria-label="Selected results">
      <div className={`bound impact-inner${impact.length === 3 ? "" : " impact-inner-flexible"}`}>
        {impact.map(({ value, suffix, description }) => (
          <div className="impact-item" key={description}>
            <strong>{value}{suffix && <span>{suffix}</span>}</strong><p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHeading({ id, section, split = false }) {
  const [first, ...rest] = section.heading.split(" ");

  return (
    <div className="section-head">
      <h2 className="section-title" id={id}>
        {first}{rest.length > 0 && <>{split && <br className="wide-break" />}{" "}{rest.join(" ")}</>}<span>.</span>
      </h2>
      {section.intro && <p>{section.intro}</p>}
    </div>
  );
}

function Experience() {
  return (
    <section className="work bound" id="work" aria-labelledby="work-title">
      <SectionHeading id="work-title" section={sections.experience} />
      <div className="work-index">
        {experience.map((entry, index) => (
          <details className="project" key={entry.id} open={index === 0}>
            <summary>
              <span className="project-meta"><span>{entry.company}</span><span>{entry.period}</span></span>
              <span className="project-title"><span>{entry.title}</span>{entry.subtitle && <small>{entry.subtitle}</small>}</span>
              <span className="project-toggle" aria-hidden="true" />
            </summary>
            <div className="project-body">
              <p className="project-role eyebrow">{entry.role}{entry.location && <><br />{entry.location}</>}</p>
              <div className="project-description">
                <p className="project-lead">{entry.summary}</p>
                {entry.highlights?.length > 0 && (
                  <dl className="experience-points">
                    {entry.highlights.map(({ label, description }) => (
                      <div key={label}><dt>{label}</dt><dd>{description}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
              {entry.result && (
                <div className="project-result"><strong>{entry.result.value}</strong><span>{entry.result.description}</span></div>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="personal-projects bound" id="projects" aria-labelledby="projects-title">
      <SectionHeading id="projects-title" section={sections.projects} />
      <div className="repository-index">
        {projects.map(({ id, title, technologies, status, description, url, linkLabel }) => {
          const label = linkLabel ?? "View on GitHub";
          return (
            <article className="repository" key={id} aria-labelledby={`project-${id}`}>
              <p className="repository-stack eyebrow">
                {technologies?.join(" · ")}{status && <><br />{status}</>}
              </p>
              <div className="repository-body">
                <h3 id={`project-${id}`}>{title}</h3><p>{description}</p>
              </div>
              {url && <a className="text-link repository-link" href={url} aria-label={`${label}: ${title}`}>{label}</a>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const categories = [...new Set(skills.map(({ category }) => category))];
  const visibleSkills = selectedCategory === null ? skills : skills.filter(({ category }) => category === selectedCategory);

  return (
    <section className="toolkit" id="stack" aria-labelledby="stack-title">
      <div className="bound toolkit-inner">
        <SectionHeading id="stack-title" section={sections.skills} split />
        <div className="stack-content">
          <div className="filters" role="group" aria-label="Filter technical skills">
            <button type="button" aria-pressed={selectedCategory === null} onClick={() => setSelectedCategory(null)}>All</button>
            {categories.map((category) => (
              <button type="button" key={category} aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>
                {category}
              </button>
            ))}
          </div>
          <span className="sr-only" role="status">{visibleSkills.length} skill groups shown.</span>
          <dl className="stack-list">
            {visibleSkills.map(({ category, label, items }) => (
              <div key={`${category}:${label}`}><dt>{label}</dt><dd>{items.join(", ")}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Education() {
  if (!education.length) return null;

  return (
    <section className="education bound" aria-labelledby="education-title">
      <h2 className="eyebrow" id="education-title">{sections.education.heading}</h2>
      {education.map(({ id, institution, qualification, location, period }, index) => (
        <Fragment key={id}>
          {index > 0 && <div className="education-divider" aria-hidden="true" />}
          <div><h3>{institution}</h3><p>{qualification}</p></div>
          <p className="eyebrow">{location}<br />{period}</p>
        </Fragment>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="bound">
        <div className="contact-main">
          <h2 id="contact-title">{sections.contact.heading}<span>.</span></h2>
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

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Impact />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}

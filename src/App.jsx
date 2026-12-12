import Contact from "./components/Contact.jsx";
import Header from "./components/Header.jsx";
import Education from "./components/sections/Education.jsx";
import Experience from "./components/sections/Experience.jsx";
import Hero from "./components/sections/Hero.jsx";
import Impact from "./components/sections/Impact.jsx";
import Projects from "./components/sections/Projects.jsx";
import Skills from "./components/sections/Skills.jsx";
import portfolio from "./data/portfolio.json";

const { profile, orbit, sections, impact, experience, projects, skills, education } = portfolio;

const sectionIds = {
  experience: "work",
  projects: "projects",
  skills: "stack",
  contact: "contact",
};

const navigation = Object.entries(sectionIds).map(([section, id]) => ({
  id,
  label: sections[section].navLabel ?? sections[section].heading,
}));

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header profile={profile} navigation={navigation} />
      <main id="main">
        <Hero profile={profile} orbitSettings={orbit} workId={sectionIds.experience} />
        <Impact metrics={impact} />
        <Experience sectionId={sectionIds.experience} section={sections.experience} entries={experience} />
        <Projects sectionId={sectionIds.projects} section={sections.projects} entries={projects} />
        <Skills sectionId={sectionIds.skills} section={sections.skills} groups={skills} />
        <Education heading={sections.education.heading} entries={education} />
      </main>
      <Contact sectionId={sectionIds.contact} heading={sections.contact.heading} profile={profile} />
    </>
  );
}

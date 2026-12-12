import { useState } from "react";
import SectionHeading from "../SectionHeading.jsx";

export default function Skills({ sectionId, section, groups }) {
  const headingId = `${sectionId}-title`;
  const [selectedCategory, setSelectedCategory] = useState(null);
  const categories = [...new Set(groups.map(({ category }) => category))];
  const visibleSkills = selectedCategory === null ? groups : groups.filter(({ category }) => category === selectedCategory);

  return (
    <section className="toolkit" id={sectionId} aria-labelledby={headingId}>
      <div className="bound toolkit-inner">
        <SectionHeading id={headingId} section={section} split />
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

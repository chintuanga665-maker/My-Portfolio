import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          title="Skills & Technologies"
          text="Technologies and concepts I've worked with across my learning and projects."
        />
        <div className="skills-grid">
          {skills.map(({ title, items, icon: Icon }) => (
            <article className="skill-card" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolioData";

export default function Skills() {
  return (
        <section className="section-wrap section-block" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title={<>Skills & <span className="gradient-text">technologies.</span></>} text="Technologies and concepts I've worked with across my learning and projects." />
          <div className="skills-grid">
            {skills.map(({ title, items, icon: Icon }) => <article className="skill-card glass-card" key={title}><div className="skill-icon"><Icon size={20} /></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

  );
}

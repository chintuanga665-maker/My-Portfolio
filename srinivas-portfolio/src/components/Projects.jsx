import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
        <section className="section-wrap section-block" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Projects I've <span className="gradient-text">built.</span></>} text="A selection of applications that demonstrate my frontend and full-stack development skills." />
          <div className="projects-list">
            {projects.map(project => <article className="project-card glass-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-content"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links"><a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub profile <ArrowUpRight size={14} /></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}</div></div>
              <div className="project-art"><img src={project.image} alt={project.name} border="0" /></div>
            </article>)}
          </div>
          <p className="project-note">Project links currently point to my GitHub profile. Replace them with each repository's direct URL and add your deployed demo URLs when available.</p>
        </section>

  );
}

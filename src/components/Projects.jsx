import { useState } from "react";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolioData";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Full-stack", "React"];
  const visibleProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="projects-heading">
          <SectionHeading
            title="Selected Work"
            text="A selection of applications that demonstrate my frontend and full-stack development skills."
          />
          <div className="project-filters">
            {filters.map(item => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="projects-grid">
          {visibleProjects.map(project => (
            <article className="project-card" key={project.number}>
              <a
                className="project-image"
                href={project.demo || project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.name}`}
              >
                <img src={project.image} alt={project.name} />
                <span><ArrowUpRight size={28} /></span>
              </a>
              <div className="project-content">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live demo</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

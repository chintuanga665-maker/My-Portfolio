import { CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <SectionHeading title="About Me" />
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I'm an Information Technology graduate (2026) with knowledge of Python,
              Django, SQL, JavaScript, React.js, and REST API integration.
            </p>
            <p>
              I enjoy developing web applications with responsive interfaces, API-driven
              data, authentication, protected routing, and useful workflows. I'm interested
              in starting my career as a Python Full Stack Developer, contributing to real
              projects, and continuously learning new technologies.
            </p>
            <a className="button button-primary" href="#contact">Let's work together</a>
          </div>
          <div className="about-profile">
            <div className="profile-card">
              <h3>Profile snapshot</h3>
              <div className="profile-stats">
                <div><strong>02</strong><span>Featured projects</span></div>
                <div><strong>2026</strong><span>IT graduate</span></div>
                <div><strong>06</strong><span>Skill categories</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="strength-row">
          {["Quick learner", "Problem-solving mindset", "Communication & collaboration", "Adaptable and self-motivated"].map(x => (
            <span key={x}><CheckCircle2 size={15} /> {x}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

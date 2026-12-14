import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
        <section className="section-wrap section-block" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title={<>A little about <span className="gradient-text">myself.</span></>} />
          <div className="about-grid">
            <div className="about-main glass-card">
              <div className="about-icon"><BriefcaseBusiness /></div>
              <h3>Curious mind. Practical builder.</h3>
              <p>I'm an Information Technology graduate (2026) with knowledge of Python, Django, SQL, JavaScript, React.js, and REST API integration. I enjoy developing web applications with responsive interfaces, API-driven data, authentication, protected routing, and useful workflows.</p>
              <p>I'm interested in starting my career as a Python Full Stack Developer, contributing to real projects, and continuously learning new technologies.</p>
            </div>
            <div className="about-side">
              <div className="stat-card glass-card"><span className="stat-number">02</span><span>Featured projects</span></div>
              <div className="stat-card glass-card"><span className="stat-number">2026</span><span>IT graduate</span></div>
              <div className="quote-card"><span>“</span><p>Build with curiosity. Improve with every iteration.</p></div>
            </div>
          </div>
          <div className="strength-row">
            {["Quick learner", "Problem-solving mindset", "Communication & collaboration", "Adaptable and self-motivated"].map(x => <span key={x}><CheckCircle2 size={15} /> {x}</span>)}
          </div>
        </section>

  );
}

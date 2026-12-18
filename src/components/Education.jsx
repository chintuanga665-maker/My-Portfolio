import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading title="Education & Certifications" />
        <div className="education-layout">
          <div className="timeline">
            {education.map(item => (
              <div className="timeline-item" key={item.degree}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </div>
            ))}
          </div>
          <div className="cert-card">
            <GraduationCap size={30} />
            <h3>Certifications</h3>
            <div className="cert-item"><span>01</span><div><b>Python Full Stack with GenAI</b><small>NxtWave · 2026</small></div></div>
            <div className="cert-item"><span>02</span><div><b>Full Stack Web Development</b><small>CodeTantra · 2024</small></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

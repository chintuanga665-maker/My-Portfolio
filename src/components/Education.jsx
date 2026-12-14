import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolioData";

export default function Education() {
  return (
        <section className="section-wrap section-block" id="education">
          <SectionHeading eyebrow="04 / BACKGROUND" title={<>Education & <span className="gradient-text">certifications.</span></>} />
          <div className="education-layout">
            <div className="timeline">
              {education.map((item, i) => <div className="timeline-item" key={item.degree}><span className="timeline-dot" /><span className="timeline-year">{item.year}</span><h3>{item.degree}</h3><p>{item.school}</p></div>)}
            </div>
            <div className="cert-card glass-card"><div className="skill-icon"><GraduationCap /></div><h3>Certifications</h3><div className="cert-item"><span>01</span><div><b>Python Full Stack with GenAI</b><small>NxtWave · 2026</small></div></div><div className="cert-item"><span>02</span><div><b>Full Stack Web Development</b><small>CodeTantra · 2024</small></div></div></div>
          </div>
        </section>

  );
}

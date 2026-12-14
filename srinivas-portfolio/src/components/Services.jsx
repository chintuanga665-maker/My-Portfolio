import { Code2, PanelsTopLeft, Database, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";

const services = [
  { icon: Code2, title: "Frontend Development", text: "Responsive, accessible interfaces built with React.js, JavaScript, HTML, and CSS." },
  { icon: Database, title: "Python & Backend", text: "Backend development with Python, Django, databases, and REST API integration." },
  { icon: PanelsTopLeft, title: "Full-stack Applications", text: "Practical web applications with reusable components, authentication, and clear user workflows." },
  { icon: Rocket, title: "Deployment & Improvements", text: "Project setup, Git-based workflows, deployment support, and continuous refinement." },
];

export default function Services() {
  return (
    <section className="section-wrap section-block" id="services">
      <SectionHeading eyebrow="03 / WHAT I DO" title={<>Turning ideas into <span className="gradient-text">web experiences.</span></>} text="Areas I enjoy working in and developing further." />
      <div className="services-grid">
        {services.map(({ icon: Icon, title, text }, index) => (
          <article className="service-card glass-card" key={title}>
            <div className="service-top"><span>0{index + 1}</span><Icon size={22} /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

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
    <section className="section section-alt" id="services">
      <div className="container">
        <SectionHeading
          title="My Services"
          text="Areas I enjoy working in and developing further."
        />
        <div className="services-grid">
          {services.map(({ icon: Icon, title, text }) => (
            <article className="service-card" key={title}>
              <Icon size={30} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

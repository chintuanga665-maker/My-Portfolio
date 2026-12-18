import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <p className="hero-kicker">Python Full Stack Developer</p>
        <h1>Srinivas<br />ANGA</h1>
        <p className="hero-description">
          I create clean, responsive web applications with Python, Django, React.js,
          and modern web technologies — turning practical ideas into useful digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">View My Work <ArrowUpRight size={17} /></a>
          <a className="button button-secondary" href="#contact">Get in Touch</a>
          <a className="button button-primary" href="/Srinivas_Anga_Resume.pdf" download>
            <Download size={17} /> Resume
          </a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/chintuanga665-maker" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href="https://www.linkedin.com/in/srinivas-anga-550252411" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href="mailto:chintuanga665@gmail.com" aria-label="Email"><Mail /></a>
        </div>
      </div>
    </section>
  );
}

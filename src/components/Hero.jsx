import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download, MapPin } from "lucide-react";

export default function Hero() {
  return (
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> AVAILABLE FOR ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Srinivas <span>Anga</span></h1>
            <h2>Python Full Stack <span className="gradient-text">Developer</span></h2>
            <p className="hero-description">I create clean, responsive web applications with Python, Django, React.js, and modern web technologies — turning practical ideas into useful digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="/Srinivas_Anga_Resume.pdf" download><Download size={17} /> Download CV</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/chintuanga665-maker" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/srinivas-anga-550252411" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:chintuanga665@gmail.com" aria-label="Email"><Mail /></a>
              <span className="social-line" />
              <span className="location"><MapPin size={14} /> Hyderabad, India</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Developer profile illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-top"><span /><span /><span /><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>01</i><b className="code-purple">const</b> developer = {"{"}</p>
                <p><i>02</i>&nbsp; name: <b className="code-green">"Srinivas"</b>,</p>
                <p><i>03</i>&nbsp; role: <b className="code-green">"Full Stack"</b>,</p>
                <p><i>04</i>&nbsp; skills: [</p>
                <p><i>05</i>&nbsp;&nbsp; <b className="code-blue">"Python"</b>,</p>
                <p><i>06</i>&nbsp;&nbsp; <b className="code-blue">"React.js"</b>,</p>
                <p><i>07</i>&nbsp;&nbsp; <b className="code-blue">"Django"</b></p>
                <p><i>08</i>&nbsp; ],</p>
                <p><i>09</i>&nbsp; learning: <b className="code-green">true</b></p>
                <p><i>10</i>{"}"};</p>
              </div>
              <div className="code-status"><span className="pulse" /> Always building, always learning</div>
            </div>
            <div className="floating-chip chip-python"><span>Py</span> Python</div>
            <div className="floating-chip chip-react"><span>⚛</span> React.js</div>
            <div className="floating-chip chip-django"><span>D</span> Django</div>
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

  );
}

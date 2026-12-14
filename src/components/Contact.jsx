
import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [state, handleSubmit] = useForm("xwlbownq");

  return (
    <section className="section-wrap contact-section section-block" id="contact">
      <SectionHeading
        eyebrow="05 / GET IN TOUCH"
        title={<>Let's start a <span className="gradient-text">conversation.</span></>}
        text="Have an opportunity, project, or question? Send me a message and let's connect."
      />

      <div className="contact-layout">
        <div className="contact-sidebar">
          <div className="contact-info-card glass-card">
            <h3>Contact Information</h3>

            <a className="contact-info-item" href="mailto:chintuanga665@gmail.com">
              <span className="contact-round-icon"><Mail /></span>
              <span><small>Email</small><b>chintuanga665@gmail.com</b></span>
            </a>

            <a className="contact-info-item" href="tel:+916309807058">
              <span className="contact-round-icon"><Phone /></span>
              <span><small>Phone</small><b>+91 63098 07058</b></span>
            </a>

            <div className="contact-info-item">
              <span className="contact-round-icon"><MapPin /></span>
              <span><small>Location</small><b>Hyderabad, Telangana, India</b></span>
            </div>
          </div>

          <div className="contact-info-card connect-card glass-card">
            <h3>Let's Connect</h3>
            <div className="connect-links">
              <a href="https://www.linkedin.com/in/srinivas-anga-550252411" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="https://github.com/chintuanga665-maker" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="mailto:chintuanga665@gmail.com" aria-label="Email"><Mail /></a>
            </div>
          </div>
        </div>

        <form className="contact-form glass-card" onSubmit={handleSubmit}>
          {state.succeeded ? (
            <p className="form-success">
              Thank you! Your message has been sent successfully.
            </p>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Your Name
                  <input name="name" type="text" placeholder="Enter Name" required />
                </label>

                <label>
                  Email Address
                  <input name="email" type="email" placeholder="Enter Mail id" required />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </label>
              </div>

              <label>
                Subject
                <input name="subject" type="text" placeholder="Subject" required />
              </label>

              <label>
                Message
                <textarea name="message" rows="7" placeholder="Write Message" required />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </label>

              <button
                className="button button-primary form-submit"
                type="submit"
                disabled={state.submitting}
              >
                {state.submitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>

              {state.errors && (
                <p className="form-hint">Unable to send your message. Please try again.</p>
              )}
            </>
          )}
        </form>
      </div>
    </section>
  );
}

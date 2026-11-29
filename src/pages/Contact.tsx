
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Sparkles } from "lucide-react";

const links = [
  { icon: Mail, label: "Email", value: "abhajkhan02@gmail.com", href: "mailto:abhajkhan02@gmail.com", external: false },
  { icon: Phone, label: "Phone", value: "+91 94004 15396", href: "tel:+919400415396", external: false },
  { icon: Github, label: "GitHub", value: "github.com/abhajkhan", href: "https://github.com/abhajkhan", external: true },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/abhajkhan", href: "https://linkedin.com/in/abhajkhan", external: true },
];

const Contact = () => (
  <section className="contact-page" aria-labelledby="contact-title">
    <p className="section-kicker"><Sparkles aria-hidden="true" size={15} /> The next good thing starts here</p>

    <div className="contact-layout">
      <div>
        <h1 className="contact-heading" id="contact-title">Let’s make<br />something <em>good.</em></h1>
        <p className="page-intro">
          Have a project in mind, a question, or just want to say hello? I’d love to hear from you.
        </p>

        <div className="contact-links" aria-label="Ways to contact Abhaj">
          {links.map((link) => {
            const LinkIcon = link.icon;

            return (
              <a
                className="contact-link"
                href={link.href}
                key={link.label}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <span className="contact-link-copy">
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-value">{link.value}</span>
                </span>
                <span className="contact-link-icon" aria-hidden="true">
                  {link.external ? <ArrowUpRight /> : <LinkIcon />}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="contact-art" aria-hidden="true">
        <div className="contact-art-shape" />
        <Sparkles className="contact-art-star contact-art-star-one" />
        <Sparkles className="contact-art-star contact-art-star-two" />
        <div className="contact-art-note">
          Tell me what you’re dreaming up.<br /><span>I’ll bring the curiosity.</span>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;

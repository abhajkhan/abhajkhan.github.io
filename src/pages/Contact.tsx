
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import BackLink from '@/components/BackLink';

const links = [
  { icon: Mail, label: 'abhajkhan02@gmail.com', href: 'mailto:abhajkhan02@gmail.com' },
  { icon: Phone, label: '+91 94004 15396', href: 'tel:+919400415396' },
  { icon: Github, label: 'github.com/abhajkhan', href: 'https://github.com/abhajkhan' },
  { icon: Linkedin, label: 'linkedin.com/in/abhajkhan', href: 'https://linkedin.com/in/abhajkhan' },
];

const Contact = () => {
  return (
    <div className="min-h-screen p-6 sm:p-12 page-enter">
      <div className="max-w-3xl mx-auto">
        <BackLink />

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tighter mb-2">Say Hi</h1>
        <div className="stripes w-full h-3 mb-8" />

        <p className="font-mono text-base sm:text-lg leading-relaxed mb-12 text-foreground/80">
          Got a project, question, or just want to chat? Reach out.
        </p>

        <div className="space-y-4">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="retro-border p-5 bg-card flex items-center gap-4 group hover:bg-primary hover:text-primary-foreground transition-colors duration-300 block"
            >
              <link.icon className="w-6 h-6 shrink-0" strokeWidth={2.5} />
              <span className="font-mono text-sm sm:text-base">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;

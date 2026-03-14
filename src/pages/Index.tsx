
import { Link } from 'react-router-dom';
import { Code, Briefcase, Award, Mail, Github, Linkedin, FileText } from 'lucide-react';

const NavIcon = ({ to, icon: Icon, label, className = '' }: { to: string; icon: any; label: string; className?: string }) => (
  <Link
    to={to}
    className={`group flex flex-col items-center gap-1 hover-wiggle ${className}`}
  >
    <div className="w-14 h-14 sm:w-16 sm:h-16 retro-border rounded-sm flex items-center justify-center bg-background transition-all group-hover:bg-primary group-hover:text-primary-foreground">
      <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
    </div>
    <span className="font-mono text-xs sm:text-sm italic text-foreground/80 group-hover:text-primary transition-colors">{label}</span>
  </Link>
);

const ExternalIcon = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex flex-col items-center gap-1 hover-wiggle"
  >
    <div className="w-14 h-14 sm:w-16 sm:h-16 retro-border rounded-sm flex items-center justify-center bg-background transition-all group-hover:bg-primary group-hover:text-primary-foreground">
      <Icon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
    </div>
    <span className="font-mono text-xs sm:text-sm italic text-foreground/80 group-hover:text-primary transition-colors">{label}</span>
  </a>
);

const Index = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center overflow-hidden relative p-4 sm:p-8">
      {/* Corner border decoration */}
      <div className="absolute inset-3 sm:inset-6 border-[3px] border-foreground rounded-sm pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 max-w-4xl w-full">
        {/* Navigation icons row */}
        <div className="flex items-end gap-4 sm:gap-8 flex-wrap justify-center">
          <NavIcon to="/about" icon={Code} label="about" />
          <NavIcon to="/projects" icon={Briefcase} label="work" />
          <NavIcon to="/certifications" icon={Award} label="certs" />
          <ExternalIcon href="https://github.com/abhajkhan" icon={Github} label="github" />
          <ExternalIcon href="https://linkedin.com/in/abhajkhan" icon={Linkedin} label="linkedin" />
        </div>

        {/* Big name */}
        <div className="text-center space-y-1">
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter text-foreground leading-none uppercase">
            Abhaj
          </h1>
          {/* Decorative stripes */}
          <div className="flex items-center gap-2 justify-center">
            <div className="stripes w-16 sm:w-24 h-6 sm:h-8" />
            <div className="h-6 sm:h-8 w-1 bg-secondary" />
            <div className="stripes w-16 sm:w-24 h-6 sm:h-8" />
          </div>
          <h1 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tighter text-foreground leading-none uppercase">
            Khan
          </h1>
        </div>

        {/* Subtitle */}
        <p className="font-display font-bold text-lg sm:text-2xl md:text-3xl tracking-wide text-foreground uppercase">
          Software Developer
        </p>

        {/* Bottom row */}
        <div className="flex items-end gap-4 sm:gap-8 flex-wrap justify-center">
          <NavIcon to="/contact" icon={Mail} label="email" />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-1 hover-wiggle"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 retro-border rounded-sm flex items-center justify-center bg-background transition-all group-hover:bg-secondary group-hover:text-secondary-foreground">
              <FileText className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.5} />
            </div>
            <span className="font-mono text-xs sm:text-sm italic text-foreground/80 group-hover:text-secondary transition-colors">resume</span>
          </a>
        </div>

        {/* Tagline */}
        <p className="font-mono text-xs sm:text-sm text-muted-foreground italic text-center">
          powered by chai & curiosity <span className="text-secondary">(not a sponsor, but I wish)</span>
        </p>
      </div>
    </div>
  );
};

export default Index;

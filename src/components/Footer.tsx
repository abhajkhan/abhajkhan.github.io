
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Abhaj Khan</h3>
              <p className="text-white/60">
                Full Stack Developer specializing in building modern web applications
                with Next.js, React.js, Django, and PostgreSQL.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Connect With Me</h3>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://github.com/abhajkhan" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a 
                  href="https://linkedin.com/in/abhajkhan" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <a 
                  href="mailto:abhajkhan@outlook.in"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  <Mail className="h-6 w-6" />
                </a>
                <a 
                  href="tel:+919400415396"
                  className="text-white/60 hover:text-primary transition-colors"
                >
                  <Phone className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/60">
            <p>© {new Date().getFullYear()} Abhaj Khan. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

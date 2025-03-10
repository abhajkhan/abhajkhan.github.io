
import { ArrowRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8 animate-fade-up">
          <div className="space-y-2">
            <p className="text-primary font-medium">Full Stack Developer</p>
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-500 animate-gradient-x">
              Abhaj Khan
            </h1>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-2">
              Creating digital experiences that matter
            </h2>
          </div>
          
          <p className="text-lg text-dark/60 max-w-2xl mx-auto">
            I'm a full stack developer passionate about building modern web applications
            using Next.js, React.js, Django and PostgreSQL.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/projects">
              <Button className="bg-primary hover:bg-primary/90 text-white group">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-primary/20 hover:border-primary/40">
                Contact Me
              </Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8">
            <a href="https://github.com/abhajkhan" target="_blank" rel="noopener noreferrer" className="text-dark/60 hover:text-primary transition-colors">
              <Github className="h-6 w-6" />
            </a>
            <a href="https://linkedin.com/in/abhajkhan" target="_blank" rel="noopener noreferrer" className="text-dark/60 hover:text-primary transition-colors">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="mailto:abhajkhan@outlook.in" className="text-dark/60 hover:text-primary transition-colors">
              <Mail className="h-6 w-6" />
            </a>
            <a href="tel:+919400415396" className="text-dark/60 hover:text-primary transition-colors">
              <Phone className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

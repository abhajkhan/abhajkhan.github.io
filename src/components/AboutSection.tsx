
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <p className="text-lg text-dark/60 max-w-2xl mx-auto">
              Full Stack Developer with experience in building modern web applications
            </p>
          </div>
          
          <div className="glass-effect p-8 rounded-lg animate-fade-up space-y-6">
            <p className="text-lg">
              I'm a passionate Full Stack Developer currently interning at Upcode Software Labs in Malappuram, Kerala. I specialize in creating responsive web applications using Next.js, React.js, Django, and PostgreSQL.
            </p>
            
            <p className="text-lg">
              My experience includes designing and implementing e-commerce applications, developing RESTful APIs, and building scalable user interfaces. I'm proficient in various technologies including Python, Django, React, Redux, and more.
            </p>
            
            <div className="pt-4">
              <Link to="/about">
                <Button className="group">
                  Learn More About Me
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass-effect p-6 rounded-lg animate-fade-up" style={{ animationDelay: '100ms' }}>
              <h3 className="text-xl font-bold mb-2">Front End</h3>
              <p className="text-dark/60 mb-4">Creating engaging user interfaces</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Next.js</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">React.js</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Redux</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">TypeScript</span>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-lg animate-fade-up" style={{ animationDelay: '200ms' }}>
              <h3 className="text-xl font-bold mb-2">Back End</h3>
              <p className="text-dark/60 mb-4">Building robust server-side logic</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Python</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Django</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Flask</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">PostgreSQL</span>
              </div>
            </div>
            
            <div className="glass-effect p-6 rounded-lg animate-fade-up" style={{ animationDelay: '300ms' }}>
              <h3 className="text-xl font-bold mb-2">Tools & Methods</h3>
              <p className="text-dark/60 mb-4">Working efficiently and collaboratively</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Git</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Agile</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">Scrum</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">CI/CD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

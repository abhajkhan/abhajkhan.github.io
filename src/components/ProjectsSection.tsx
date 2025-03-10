
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const ProjectCard = ({ title, description, technologies, delay }) => {
  return (
    <div 
      className="glass-effect p-6 rounded-lg animate-fade-up" 
      style={{ animationDelay: `${delay}ms` }}
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-dark/60 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.map((tech, index) => (
          <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "goodGoods",
      description: "A modern and responsive e-commerce platform with product listings and secure checkout.",
      technologies: ["Next.js", "Bootstrap", "REST API"]
    },
    {
      title: "Ecomm.in",
      description: "Full-stack e-commerce solution with dynamic product browsing and user authentication.",
      technologies: ["Django", "Bootstrap", "PostgreSQL"]
    },
    {
      title: "Gigger",
      description: "A web-based platform for gig workers with task creation and user rating systems.",
      technologies: ["Django", "PostgreSQL"]
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">My Projects</h2>
            <p className="text-lg text-dark/60 max-w-2xl mx-auto">
              Here are some of the projects I've worked on
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                delay={index * 100}
              />
            ))}
          </div>
          
          <div className="text-center pt-8">
            <Link to="/projects">
              <Button className="group">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

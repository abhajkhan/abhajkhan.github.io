
import { ArrowUpRight, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const ProjectCard = ({ 
  title, 
  description, 
  technologies, 
  link, 
  githubLink,
  points,
  delay
}) => {
  return (
    <div 
      className="glass-effect p-8 rounded-lg animate-fade-up hover:shadow-lg transition-all"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">{title}</h3>
            <div className="flex items-center gap-2">
              {githubLink && (
                <a 
                  href={githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-dark/60 hover:text-primary transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
              )}
              {link && (
                <a 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-dark/60 hover:text-primary transition-colors"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
          <p className="text-dark/60 mt-2">{description}</p>
        </div>
        
        <div className="space-y-4">
          <ul className="space-y-2">
            {points.map((point, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-primary">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span key={index} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "goodGoods: E-commerce Website",
      description: "A modern e-commerce platform with comprehensive product management and secure checkout process.",
      technologies: ["Next.js", "Bootstrap", "REST API"],
      link: "https://goodgoods.example.com",
      githubLink: "https://github.com/abhajkhan/goodgoods",
      points: [
        "Developed a modern and responsive e-commerce platform.",
        "Streamlined the user checkout experience with efficient cart management and payment workflows."
      ]
    },
    {
      title: "Ecomm.in: E-commerce Application",
      description: "A full-stack e-commerce solution with dynamic product browsing and user authentication.",
      technologies: ["Django", "Bootstrap", "PostgreSQL"],
      link: "https://ecomm.in",
      githubLink: "https://github.com/abhajkhan/ecomm",
      points: [
        "Built a full-stack e-commerce solution with dynamic product browsing and user authentication.",
        "Integrated PostgreSQL for efficient data management and secure transactions."
      ]
    },
    {
      title: "Gigger: Platform for Gig Workers",
      description: "A web-based platform that enables users to post and accept local tasks with expiration periods.",
      technologies: ["Django", "PostgreSQL"],
      link: "https://gigger.example.com",
      githubLink: "https://github.com/abhajkhan/gigger",
      points: [
        "Developed a dynamic platform for gig workers to connect with local opportunities.",
        "Features include user authentication, task creation and browsing, notifications, and user rating systems."
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">My Projects</h1>
            <p className="text-lg text-dark/70">
              Here are some of the key projects I've worked on, showcasing my skills in full-stack development.
            </p>
          </div>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                link={project.link}
                githubLink={project.githubLink}
                points={project.points}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;


import { ArrowUpRight } from 'lucide-react';
import BackLink from '@/components/BackLink';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
}

const projects: Project[] = [
  {
    title: 'Gigger',
    description: 'A gig management platform with user roles, task management, and notifications. Academic project built with Django & PostgreSQL.',
    tech: ['Python', 'Django', 'PostgreSQL'],
    github: 'https://github.com/abhajkhan/gigger',
  },
  {
    title: 'goodGoods',
    description: 'Modern e-commerce platform with product listings, cart management, and streamlined checkout.',
    tech: ['Next.js', 'Bootstrap', 'REST API'],
    github: 'https://github.com/abhajkhan/goodgoods',
  },
  {
    title: 'Ecomm.in',
    description: 'Full-stack e-commerce solution with dynamic product browsing, user authentication, and secure transactions.',
    tech: ['Django', 'Bootstrap', 'PostgreSQL'],
    github: 'https://github.com/abhajkhan/ecomm',
  },
];

const Projects = () => {
  return (
    <div className="min-h-screen p-6 sm:p-12 page-enter">
      <div className="max-w-3xl mx-auto">
        <BackLink />

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tighter mb-2">Work</h1>
        <div className="stripes w-full h-3 mb-8" />

        <p className="font-mono text-base sm:text-lg leading-relaxed mb-12 text-foreground/80">
          Things I've built — from e-commerce platforms to gig economies.
        </p>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <div key={i} className="retro-border p-6 sm:p-8 bg-card group hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight">
                  {project.title}
                </h2>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 font-mono text-xs shrink-0 opacity-70 group-hover:opacity-100 transition-opacity"
                  >
                    view <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
              <p className="font-mono text-sm leading-relaxed mb-5 opacity-80">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, j) => (
                  <span key={j} className="font-mono text-xs px-3 py-1 retro-border bg-background text-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;

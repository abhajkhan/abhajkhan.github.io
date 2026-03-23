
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
    description:
      'A full-featured local gig marketplace connecting task posters with nearby gig workers. Includes role-based accounts with identity/phone verification, city-based discovery, a complete application → approval → completion workflow, in-app notifications, and post-job reviews/ratings to build trust and accountability.',
    tech: [
      'Django 5',
      'PostgreSQL',
      'Bootstrap',
      'Twilio (SMS verification)',
    ],
    github: 'https://github.com/abhajkhan/gigger-the-project',
  },

  {
    title: 'goodGoods',
    description:
      'A modern e-commerce frontend built with Next.js (App Router) featuring product discovery, category browsing, dynamic product detail pages, and a fully working cart (add/remove/update quantities + totals). Clean component structure with a services layer for API consumption and a Cart context for state management.',
    tech: [
      'Next.js 15 (App Router)',
      'React 19',
      'Bootstrap 5',
      'React-Bootstrap',
    ],
    github: 'https://github.com/abhajkhan/goodGoods',
  },

  {
    title: 'Fera Gold & Diamonds',
    description:
      'A production-style brand website built with Next.js, optimized for performance and modern UI. Uses a component-driven approach with Tailwind CSS and integrates Vercel Blob for handling/storing media assets—ideal for a premium product showcase experience.',
    tech: [
      'Next.js 15',
      'React 19',
      'Tailwind CSS',
      'PostCSS',
      'Vercel Blob',
    ],
    github: 'https://github.com/abhajkhan/feragoldanddiamonds',
  },

  {
    title: 'Haajar Itto (Lab Attendance Kiosk)',
    description:
      'A centralized kiosk-based lab attendance system designed to prevent proxy attendance. Faculty create sessions and students check-in/out via QR/Barcode scanning; the system logs attendance with full session context, supports late check-in reason capture, and enables reporting/export for auditing.',
    tech: [
      'Python',
      'Tkinter',
      'ttkbootstrap',
      'SQLAlchemy',
      'SQL (SQLite/MySQL-ready)',
      'OpenCV',
      'pyzbar (QR/Barcode scanning)',
      'Pandas',
      'ReportLab',
      'PyInstaller',
    ],
    github: 'https://github.com/abhajkhan/haajar-app',
  },

  {
    title: 'Leavolii',
    description:
      'An AI-powered leave-letter generator chatbot with a simple, fast Streamlit UI. Collects user intent/details and generates polished leave letters instantly—built for a smooth non-technical user experience and rapid iteration.',
    tech: [
      'Python',
      'Streamlit',
      'OpenAI API',
      'Pandas',
    ],
    github: 'https://github.com/abhajkhan/Leavolii',
  },

  {
    title: 'Smart Campus Agent',
    description:
      'An AI agent platform for campus-style workflows, combining an API backend with a lightweight Streamlit interface. Built to support tool-using assistant flows (LLM + function-like reasoning) and expose endpoints for structured interactions.',
    tech: [
      'Python',
      'FastAPI',
      'Uvicorn',
      'Pydantic',
      'PydanticAI',
      'Streamlit',
      'Groq API',
      'Jinja2',
    ],
    github: 'https://github.com/abhajkhan/smart-campus-agent',
  },

  {
    title: 'Karakkambi UI',
    description:
      'A modern, fast React UI built with Vite and TypeScript, designed as a deployable web client. Includes PWA support (offline-capable caching strategy), API integration via Axios, and real-time communication support via Socket.IO—ready for building app-like web experiences.',
    tech: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Axios',
      'Socket.IO Client',
      'PWA (vite-plugin-pwa)',
    ],
    github: 'https://github.com/abhajkhan/karakkambi-ui',
  },

  {
    title: 'NexaRoad Backend',
    description:
      'A Django REST backend for a location-based roadside assistance platform. Exposes APIs to list service providers near a latitude/longitude and provides a catalog of services (fuel, towing, puncture, ambulance, etc.), leveraging geospatial calculations for proximity-based discovery.',
    tech: [
      'Django 5',
      'Django REST Framework',
      'Geopy',
    ],
    github: 'https://github.com/abhajkhan/NexaRoad-backend',
  },

  {
    title: 'Employee Package API',
    description:
      'A backend API that computes and updates employee compensation packages. Provides endpoints to retrieve salary breakdown details and update compensation inputs (CTC, allowance percentages, etc.), returning structured JSON suitable for payroll/HR integrations.',
    tech: ['Python', 'REST API', 'JSON API design'],
    github: 'https://github.com/abhajkhan/task-abhajkhan-api',
  },

  {
    title: 'Ecomm.in',
    description:
      'A Django-based full-stack e-commerce web application showcasing a classic server-rendered shopping flow. Built as a learning/full-stack project with Django’s MVC structure, templates, and database-backed models to support product browsing and core commerce functionality.',
    tech: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap', 'SQL Database'],
    github: 'https://github.com/abhajkhan/Ecomm.in',
  },

  {
    title: 'React E-commerce (Redux Toolkit)',
    description:
      'A React-based e-commerce UI focused on state management patterns with Redux Toolkit. Implements typical storefront flows (catalog, cart interactions, UI components) and demonstrates scalable front-end architecture with a predictable global store.',
    tech: ['React', 'Redux Toolkit', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/abhajkhan/react-ecommerce-project',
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

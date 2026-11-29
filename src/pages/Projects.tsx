
import {
  ArrowUpRight,
  Bot,
  Calculator,
  Gem,
  MapPin,
  MessageCircle,
  QrCode,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Store,
  Users,
  type LucideIcon,
} from "lucide-react";

type ProjectTone = "mint" | "sun" | "rose" | "paper";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  icon: LucideIcon;
  tone: ProjectTone;
  caption: string;
}

const projects: Project[] = [
  {
    title: "Gigger",
    description: "A neighborhood marketplace for people posting small gigs and the local workers ready to take them on—with applications, job hand-offs, and reviews.",
    tech: ["Django 5", "PostgreSQL", "Twilio"],
    github: "https://github.com/abhajkhan/gigger-the-project",
    icon: Users,
    tone: "mint",
    caption: "people, tasks & trust",
  },
  {
    title: "goodGoods",
    description: "A modern shopfront with category browsing, product pages, and a cart that keeps quantities and totals in sync.",
    tech: ["Next.js 15", "React 19", "Bootstrap 5"],
    github: "https://github.com/abhajkhan/goodGoods",
    icon: ShoppingBag,
    tone: "sun",
    caption: "a little shop, well made",
  },
  {
    title: "Fera Gold & Diamonds",
    description: "A polished jewellery storefront that gives products room to shine, built with a component-driven Next.js front end and managed media.",
    tech: ["Next.js 15", "Tailwind CSS", "Vercel Blob"],
    github: "https://github.com/abhajkhan/feragoldanddiamonds",
    icon: Gem,
    tone: "rose",
    caption: "made to let the details shine",
  },
  {
    title: "Haajar Itto",
    description: "A shared lab kiosk for QR and barcode attendance, late check-ins, and tidy reporting—built around a straightforward check-in flow.",
    tech: ["Python", "Tkinter", "SQLAlchemy"],
    github: "https://github.com/abhajkhan/haajar-app",
    icon: QrCode,
    tone: "paper",
    caption: "lab check-in, simplified",
  },
  {
    title: "Leavolii",
    description: "A small assistant that turns a few details into a ready-to-use leave letter through a simple, chat-like flow.",
    tech: ["Python", "Streamlit", "OpenAI API"],
    github: "https://github.com/abhajkhan/Leavolii",
    icon: MessageCircle,
    tone: "mint",
    caption: "a helpful note, made together",
  },
  {
    title: "Smart Campus Agent",
    description: "A campus-style assistant pairing a Python API with a lightweight interface for tool-supported, structured requests.",
    tech: ["Python", "FastAPI", "PydanticAI"],
    github: "https://github.com/abhajkhan/smart-campus-agent",
    icon: Bot,
    tone: "sun",
    caption: "small tools, useful answers",
  },
  {
    title: "Karakkambi UI",
    description: "A React client with offline support, API-connected screens, and real-time communication for app-like web experiences.",
    tech: ["React 19", "Vite", "Socket.IO"],
    github: "https://github.com/abhajkhan/karakkambi-ui",
    icon: Smartphone,
    tone: "rose",
    caption: "web with an app-like feel",
  },
  {
    title: "NexaRoad Backend",
    description: "A roadside assistance API for finding nearby service providers and exploring services such as towing, fuel, and puncture repair.",
    tech: ["Django 5", "Django REST", "Geopy"],
    github: "https://github.com/abhajkhan/NexaRoad-backend",
    icon: MapPin,
    tone: "paper",
    caption: "help, closer to the road",
  },
  {
    title: "Employee Package API",
    description: "An API for calculating and updating compensation packages, returning clear breakdowns for payroll and HR workflows.",
    tech: ["Python", "REST API", "JSON"],
    github: "https://github.com/abhajkhan/task-abhajkhan-api",
    icon: Calculator,
    tone: "mint",
    caption: "the numbers, made clearer",
  },
  {
    title: "Ecomm.in",
    description: "A classic Django shopping flow for browsing products and exploring the building blocks of a full-stack store.",
    tech: ["Python", "Django", "Bootstrap"],
    github: "https://github.com/abhajkhan/Ecomm.in",
    icon: Store,
    tone: "sun",
    caption: "browse, discover, shop",
  },
  {
    title: "React E-commerce",
    description: "A React storefront centered on a Redux Toolkit cart and the state patterns behind everyday shopping.",
    tech: ["React", "Redux Toolkit", "JavaScript"],
    github: "https://github.com/abhajkhan/react-ecommerce-project",
    icon: ShoppingCart,
    tone: "rose",
    caption: "a cart with good state of mind",
  },
];

const Projects = () => (
  <section className="projects-page" aria-labelledby="projects-title">
    <div className="projects-heading-row">
      <div>
        <p className="section-kicker">A few things from my workbench</p>
        <h1 className="page-heading" id="projects-title">Made with <em>care.</em></h1>
        <p className="page-intro">A mix of useful products, playful experiments, and the behind-the-scenes bits that make them work.</p>
      </div>
      <span className="project-count">{projects.length} projects · and counting</span>
    </div>

    <div className="project-grid">
      {projects.map((project, index) => {
        const ProjectIcon = project.icon;

        return (
          <article className="project-card" key={project.title}>
            <div className={`project-art project-art--${project.tone}`} aria-hidden="true">
              <span className="project-art-index">{String(index + 1).padStart(2, "0")}</span>
              <ProjectIcon className="project-art-icon" />
              <span className="project-art-caption">{project.caption}</span>
            </div>
            <div className="project-info">
              <div className="project-title-row">
                <h2 className="project-title">{project.title}</h2>
                <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  GitHub <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags" aria-label="Technologies used">
                {project.tech.map((technology) => (
                  <span className="project-tag" key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default Projects;


import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code, 
  Database, 
  Globe, 
  GitBranch, 
  Layers 
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const Skills = () => {
  const skillCategories = [
    {
      title: "Back End Development",
      icon: <Code className="h-5 w-5 text-primary" />,
      skills: ["Python", "Django", "Flask"]
    },
    {
      title: "Databases",
      icon: <Database className="h-5 w-5 text-primary" />,
      skills: ["MySQL", "PostgreSQL"]
    },
    {
      title: "Front End Development",
      icon: <Globe className="h-5 w-5 text-primary" />,
      skills: ["Next.js", "React.js", "Redux", "TypeScript", "Bootstrap", "HTML", "CSS"]
    },
    {
      title: "Version Control",
      icon: <GitBranch className="h-5 w-5 text-primary" />,
      skills: ["Git", "GitHub", "GitLab"]
    },
    {
      title: "Other Tools & Methodologies",
      icon: <Layers className="h-5 w-5 text-primary" />,
      skills: ["Postman", "Agile", "Scrum", "CI/CD"]
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {skillCategories.map((category, index) => (
        <div key={index} className="glass-effect p-6 rounded-lg animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
          <div className="flex items-center gap-2 mb-4">
            {category.icon}
            <h3 className="font-semibold text-lg">{category.title}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill, i) => (
              <span key={i} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Education = () => {
  return (
    <div className="space-y-6">
      <div className="glass-effect p-6 rounded-lg animate-fade-up">
        <div className="flex items-start gap-4">
          <GraduationCap className="h-6 w-6 text-primary mt-1" />
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
              <h3 className="font-semibold text-lg">University of Calicut</h3>
              <span className="text-dark/60 text-sm">Aug 2022 – Mar 2025</span>
            </div>
            <p className="text-dark/80">Bachelor of Computer Applications</p>
            <p className="text-dark/60 text-sm">Calicut, Kerala</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <div className="space-y-6">
      <div className="glass-effect p-6 rounded-lg animate-fade-up">
        <div className="flex items-start gap-4">
          <Briefcase className="h-6 w-6 text-primary mt-1" />
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
              <h3 className="font-semibold text-lg">Upcode Software Labs</h3>
              <span className="text-dark/60 text-sm">August 2024 – Present</span>
            </div>
            <p className="font-medium text-dark/80">Full Stack Developer Intern</p>
            <p className="text-dark/60 text-sm mb-4">Malappuram, Kerala</p>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Designed and implemented a responsive e-commerce application using Next.js and Bootstrap.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Developed and optimized RESTful APIs using Django and PostgreSQL to improve data retrieval efficiency.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Applied React.js, Redux, and Bootstrap in multiple projects to build scalable and user-friendly applications.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Improved code maintainability and collaboration by using Git for version control and code reviews.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">•</span>
                <span>Participated in Agile development cycles with daily stand-ups and sprint planning, ensuring timely project delivery.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const Achievements = () => {
  return (
    <div className="space-y-6">
      <div className="glass-effect p-6 rounded-lg animate-fade-up">
        <div className="flex items-start gap-4">
          <Award className="h-6 w-6 text-primary mt-1" />
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Artificial Intelligence Fundamentals</h3>
              <p className="text-dark/60">IBM SkillsBuild (Jan 2025)</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Scholarship Winner</h3>
              <p className="text-dark/60">Full Stack Development Master Internship at Upcode Software Labs (July 2024)</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">24hr Inter-College Hackathon Participant</h3>
              <p className="text-dark/60">SAFI Institute of Advanced Study (Feb 2025)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">About Me</h1>
            <p className="text-lg text-dark/70">
              I'm a passionate Full Stack Developer with experience in building modern web applications
              using a variety of technologies. Currently, I'm a Full Stack Developer Intern at Upcode Software Labs
              where I develop responsive e-commerce applications and RESTful APIs.
            </p>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold">Experience</h2>
            <Experience />
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold">Technical Skills</h2>
            <Skills />
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold">Education</h2>
            <Education />
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold">Certifications & Achievements</h2>
            <Achievements />
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Interests</h2>
            <div className="flex flex-wrap gap-3">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">Machine Learning & AI</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">UI/UX & Web Designing</span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full">Web & App Development</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

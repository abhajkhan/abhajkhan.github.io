
import BackLink from '@/components/BackLink';

const About = () => {
  const skills = [
    { category: 'Languages', items: ['C', 'Python', 'C#', 'JavaScript', 'TypeScript'] },
    { category: 'Frameworks', items: ['Django', 'Flask', '.NET Core', 'React', 'Next.js', 'Redux'] },
    { category: 'Databases', items: ['MSSQL', 'PostgreSQL'] },
    { category: 'Tools', items: ['Git', 'Docker', 'Postman', 'Agile'] },
  ];

  const experience = [
    {
      company: 'Kiebot Learning Solutions',
      location: 'Kannur, Kerala',
      roles: [
        { title: 'Junior Software Engineer', period: 'May 2025 – Aug 2025' },
        { title: 'Application Developer Trainee', period: 'Jan 2025 – Apr 2025' },
      ],
    },
    {
      company: 'Upcode Software Labs',
      location: 'Malappuram, Kerala',
      roles: [
        { title: 'Full Stack Developer Intern', period: 'Aug 2024 – Jan 2025' },
      ],
    },
  ];

  const education = [
    { degree: 'Master of Computer Applications', school: 'TKM College of Engineering, Kollam', period: '2025 – 2027' },
    { degree: 'Bachelor of Computer Applications', school: 'University of Calicut', period: '2022 – 2025' },
  ];

  return (
    <div className="min-h-screen p-6 sm:p-12 page-enter">
      <div className="max-w-3xl mx-auto">
        <BackLink />

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tighter mb-2">About</h1>
        <div className="stripes w-full h-3 mb-8" />

        <p className="font-mono text-base sm:text-lg leading-relaxed mb-12 text-foreground/80">
          I'm a software developer from Kerala, India — building APIs, crafting UIs, and shipping products.
          I work across the stack with Django, .NET Core, React, and Next.js. Currently pursuing my MCA at TKM College of Engineering.
        </p>

        {/* Experience */}
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-6">Experience</h2>
        <div className="space-y-6 mb-12">
          {experience.map((exp, i) => (
            <div key={i} className="retro-border p-5 sm:p-6 bg-card">
              <h3 className="font-display font-bold text-lg sm:text-xl">{exp.company}</h3>
              <p className="font-mono text-xs text-muted-foreground italic mb-3">{exp.location}</p>
              {exp.roles.map((role, j) => (
                <div key={j} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <span className="font-mono text-sm">{role.title}</span>
                  <span className="font-mono text-xs text-muted-foreground">{role.period}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Skills */}
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-6">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {skills.map((group, i) => (
            <div key={i} className="retro-border p-5 bg-card">
              <h3 className="font-display font-bold text-base mb-3">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, j) => (
                  <span key={j} className="font-mono text-xs px-3 py-1 retro-border bg-background">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-6">Education</h2>
        <div className="space-y-4 mb-12">
          {education.map((edu, i) => (
            <div key={i} className="retro-border p-5 bg-card">
              <h3 className="font-display font-bold text-base">{edu.degree}</h3>
              <p className="font-mono text-xs text-muted-foreground">{edu.school} · {edu.period}</p>
            </div>
          ))}
        </div>

        {/* Interests */}
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-tight mb-6">Interests</h2>
        <div className="flex flex-wrap gap-3 mb-8">
          {['Machine Learning & AI', 'UI/UX Design', 'Web Development', 'Open Source'].map((interest, i) => (
            <span key={i} className="font-mono text-sm px-4 py-2 bg-primary text-primary-foreground retro-border">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;

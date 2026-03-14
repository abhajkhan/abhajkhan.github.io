
import BackLink from '@/components/BackLink';

const certs = [
  { title: 'Docker Essentials', issuer: 'Cognitive Class', date: 'Mar 2025' },
  { title: 'Intro to Containers, Kubernetes & OpenShift', issuer: 'Cognitive Class', date: 'Sep 2025' },
  { title: 'Artificial Intelligence Fundamentals', issuer: 'IBM SkillsBuild', date: 'Jan 2025' },
];

const Certifications = () => {
  return (
    <div className="min-h-screen p-6 sm:p-12 page-enter">
      <div className="max-w-3xl mx-auto">
        <BackLink />

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tighter mb-2">Certs</h1>
        <div className="stripes w-full h-3 mb-8" />

        <p className="font-mono text-base sm:text-lg leading-relaxed mb-12 text-foreground/80">
          Certifications & credentials I've earned along the way.
        </p>

        <div className="space-y-4">
          {certs.map((cert, i) => (
            <div key={i} className="retro-border p-6 bg-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-lg sm:text-xl">{cert.title}</h2>
                <p className="font-mono text-xs text-muted-foreground italic">{cert.issuer}</p>
              </div>
              <span className="font-mono text-xs text-muted-foreground shrink-0">{cert.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;

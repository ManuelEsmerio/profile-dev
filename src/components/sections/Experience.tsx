import React from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Senior Full Stack Developer',
    company: 'TechFlow Solutions',
    period: '2022 - Present',
    description: 'Leading the development of a microservices-based SaaS platform. Optimizing frontend performance and architecting scalable backend systems.',
    type: 'work'
  },
  {
    role: 'Full Stack Engineer',
    company: 'Innovate Digital',
    period: '2020 - 2022',
    description: 'Built and maintained multiple client projects using React and Node.js. Implemented CI/CD pipelines and automated testing suites.',
    type: 'work'
  },
  {
    role: 'B.S. in Computer Science',
    company: 'Metropolis University',
    period: '2016 - 2020',
    description: 'Specialized in Software Engineering and Distributed Systems. Graduated with honors.',
    type: 'edu'
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">My <span className="text-primary">Journey</span></h2>
          <p className="text-muted-foreground">A timeline of my professional growth and academic achievements.</p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:left-8 before:w-0.5 before:bg-white/10">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-16 group">
              <div className={`absolute left-4 top-0 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-300 border-4 border-background ${exp.type === 'work' ? 'bg-primary text-white' : 'bg-accent text-white'} group-hover:scale-125`}>
                {exp.type === 'work' ? <Briefcase size={14} /> : <GraduationCap size={14} />}
              </div>
              <div className="glass-card p-6 rounded-2xl space-y-2 hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                  <h3 className="text-xl font-bold">{exp.role}</h3>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
                    <Calendar size={12} />
                    {exp.period}
                  </div>
                </div>
                <div className="text-sm font-medium text-accent">{exp.company}</div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

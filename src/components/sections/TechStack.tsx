import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Code2, 
  Database, 
  Layers, 
  Cpu, 
  Smartphone, 
  Globe,
  Zap,
  ShieldCheck
} from 'lucide-react';

const technologies = [
  { name: 'JavaScript', icon: Code2, category: 'Language', level: '95%' },
  { name: 'TypeScript', icon: ShieldCheck, category: 'Language', level: '90%' },
  { name: 'React / Next.js', icon: Globe, category: 'Frontend', level: '95%' },
  { name: 'Node.js', icon: Cpu, category: 'Backend', level: '85%' },
  { name: 'Prisma / MySQL', icon: Database, category: 'Database', level: '80%' },
  { name: 'Tailwind CSS', icon: Layers, category: 'Styling', level: '95%' },
];

export const TechStack = () => {
  return (
    <section id="skills" className="py-24 bg-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Technical <span className="text-primary">Mastery</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My diverse toolkit allows me to tackle complex problems across the entire stack, from architecture to pixel-perfect UI.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {technologies.map((tech, idx) => (
            <Card key={idx} className="glass-card hover:border-primary/50 transition-all duration-300 group overflow-hidden">
              <CardContent className="p-6 flex flex-col items-center justify-center space-y-4 text-center">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <tech.icon size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">{tech.name}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{tech.category}</p>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-primary h-full transition-all duration-1000" style={{ width: tech.level }}></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold font-headline">Tools & Environment</h3>
            <div className="flex flex-wrap gap-3">
              {['VS Code', 'Git', 'Docker', 'AWS', 'Figma', 'Postman', 'Vercel', 'Firebase', 'Jest'].map(tool => (
                <span key={tool} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-primary/10 transition-colors">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-8 rounded-3xl space-y-6 purple-glow">
            <div className="flex items-center gap-3 text-primary">
              <Zap size={24} />
              <h4 className="text-xl font-bold uppercase tracking-tight">Performance First</h4>
            </div>
            <p className="text-muted-foreground">
              I specialize in building lightning-fast applications with optimized Core Web Vitals. Every kilobyte counts, and user experience is paramount.
            </p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">99</div>
                <div className="text-xs text-muted-foreground">Lighthouse</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">&lt;1s</div>
                <div className="text-xs text-muted-foreground">LCP</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-xs text-muted-foreground">CLS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
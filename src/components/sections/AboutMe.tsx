import React from 'react';
import { User, Code, Heart, Sparkles } from 'lucide-react';

export const AboutMe = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden bg-primary/20 glass-card relative z-10 group">
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 mix-blend-overlay group-hover:opacity-50 transition-opacity" />
             <div className="absolute inset-0 flex items-center justify-center">
                <User size={120} className="text-primary/50 animate-float" />
             </div>
             {/* Decorative labels */}
             <div className="absolute top-8 left-8 p-4 glass-card rounded-2xl shadow-xl animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Code size={18} /> Full Stack
                </div>
             </div>
             <div className="absolute bottom-8 right-8 p-4 glass-card rounded-2xl shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2 text-accent font-bold">
                  <Sparkles size={18} /> 5+ Years Exp.
                </div>
             </div>
          </div>
          <div className="absolute -top-10 -left-10 w-full h-full border-2 border-primary/20 rounded-3xl -z-10 translate-x-4 translate-y-4" />
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
             <h2 className="text-4xl md:text-5xl font-bold font-headline">Who is <span className="text-primary">Alex Rivera?</span></h2>
             <p className="text-xl font-medium text-accent">Bridging the gap between complex logic and stunning design.</p>
          </div>
          
          <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
            <p>
              I am a results-driven Full Stack Developer with over 5 years of experience building scalable web applications. My journey started with a fascination for how code can solve human problems, and it has evolved into a career dedicated to shipping high-quality products.
            </p>
            <p>
              I specialize in the <span className="text-foreground font-bold underline decoration-primary underline-offset-4">TypeScript ecosystem</span>, crafting robust backends with Node.js and interactive frontends with React. I believe that performance and accessibility are not features, but fundamental requirements.
            </p>
            <p className="flex items-center gap-2">
              <Heart className="text-red-500 fill-current" size={20} />
              When I'm not coding, you'll find me exploring generative art, contributing to open source, or enjoying a perfect cup of specialty coffee.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Projects Delivered</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">15+</div>
              <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Tech Stacks Mastered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

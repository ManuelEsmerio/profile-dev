"use client"

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { portfolioData } from '@/lib/portfolio-data';

export const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = portfolioData.personalInfo.role;
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new projects
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight font-headline">
              Building <span className="text-gradient">exceptional</span> digital experiences.
            </h1>
            <p className="text-xl md:text-2xl font-medium text-muted-foreground flex items-center gap-2">
              <Terminal size={24} className="text-primary" />
              <span className="border-r-2 border-primary pr-2 animate-blink">{typedText}</span>
            </p>
            <p className="text-lg text-muted-foreground max-w-lg">
              Passionate about creating clean, scalable, and high-performance applications that solve real-world problems.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full hover:scale-105 transition-transform" asChild>
              <a href="#projects">
                View My Projects <ArrowRight className="ml-2" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full border-primary/30 text-primary hover:bg-primary/10 hover:border-primary transition-all">
              <Download className="mr-2" /> Download CV
            </Button>
          </div>
        </div>

        <div className="hidden md:block relative animate-fade-in">
          <div className="relative z-10 glass-card p-4 rounded-3xl overflow-hidden animate-float">
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
              <div className="ml-4 h-4 w-48 bg-white/5 rounded-full" />
            </div>
            <pre className="text-sm font-mono text-primary/80 overflow-x-hidden">
              <code>{`const developer = {
  name: '${portfolioData.personalInfo.name}',
  role: '${portfolioData.personalInfo.role}',
  skills: ['React', 'TypeScript', 'Node'],
  passion: 'Clean Code & Great UX',
  status: 'Available',
  solve: (problem) => {
    return innovativeSolution(problem);
  }
};

// Ready to ship code 🚀`}</code>
            </pre>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

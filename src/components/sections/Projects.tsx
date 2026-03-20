"use client"

import React, { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, Filter } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    title: 'Florarte E-commerce',
    description: 'A high-end floral boutique e-commerce platform with real-time stock tracking and stripe integration.',
    image: PlaceHolderImages.find(img => img.id === 'project-ecommerce')?.imageUrl || '',
    tech: ['Next.js', 'Prisma', 'Stripe', 'Tailwind'],
    github: 'https://github.com',
    live: 'https://demo.com',
    category: 'Full Stack'
  },
  {
    title: 'AlgoMaster Clone',
    description: 'An interactive coding practice platform with a custom sandbox for running JavaScript and TypeScript.',
    image: PlaceHolderImages.find(img => img.id === 'project-algo')?.imageUrl || '',
    tech: ['React', 'Node.js', 'Redis', 'Docker'],
    github: 'https://github.com',
    live: 'https://demo.com',
    category: 'Backend'
  },
  {
    title: 'FitTrack Pro',
    description: 'Personalized fitness dashboard with health metrics tracking and nutritional goal setting.',
    image: PlaceHolderImages.find(img => img.id === 'project-mobile')?.imageUrl || '',
    tech: ['React Native', 'Firebase', 'Chart.js'],
    github: 'https://github.com',
    live: 'https://demo.com',
    category: 'Mobile'
  }
];

export const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Full Stack', 'Backend', 'Mobile'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-headline">Featured <span className="text-primary">Creations</span></h2>
            <p className="text-muted-foreground max-w-xl">
              A collection of projects that push the boundaries of modern web development and user experience.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-full border border-white/10">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-primary text-white' : 'text-muted-foreground hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <Card key={idx} className="glass-card group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              <div className="relative aspect-video overflow-hidden rounded-t-xl">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  width={600}
                  height={400}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint="project screenshot"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Button variant="secondary" size="sm" className="rounded-full" asChild>
                    <a href={project.live} target="_blank"><ExternalLink size={16} className="mr-2" /> Live Demo</a>
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full border-white/20 bg-black/50 text-white" asChild>
                    <a href={project.github} target="_blank"><Github size={16} className="mr-2" /> GitHub</a>
                  </Button>
                </div>
              </div>
              <CardContent className="p-6 space-y-4 flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-none">{project.category}</Badge>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80 px-2 py-1 bg-white/5 rounded border border-white/10">{t}</span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

"use client"

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Code, Smartphone, Wind, Calculator, Brain } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const miniApps = [
  {
    title: 'Weather Glance',
    icon: Wind,
    description: 'Real-time weather data visualization using OpenWeather API.',
    color: 'bg-blue-500',
    demo: 'weather'
  },
  {
    title: 'Algo Solver',
    icon: Brain,
    description: 'Visual recursive algorithm solver for complex sorting problems.',
    color: 'bg-purple-500',
    demo: 'algo'
  },
  {
    title: 'Glassmorphism Gen',
    icon: Smartphone,
    description: 'Real-time CSS glassmorphism generator for modern UIs.',
    color: 'bg-pink-500',
    demo: 'glass'
  }
];

export const InteractiveDemos = () => {
  return (
    <section id="demos" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Live <span className="text-primary">Playground</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Interact with mini-applications built to demonstrate specific technical capabilities and UI patterns.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {miniApps.map((app, idx) => (
            <Card key={idx} className="glass-card group overflow-hidden border-white/5">
              <div className={`h-2 w-full ${app.color}`} />
              <CardHeader className="text-center">
                <div className={`w-16 h-16 rounded-2xl ${app.color}/10 mx-auto flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <app.icon size={32} />
                </div>
                <CardTitle className="text-2xl font-bold">{app.title}</CardTitle>
                <p className="text-muted-foreground text-sm mt-2">{app.description}</p>
              </CardHeader>
              <CardContent className="flex justify-center pb-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="rounded-full border-primary/30 text-primary hover:bg-primary/10">
                      Launch Demo <Play size={16} className="ml-2 fill-current" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl h-[600px] glass-card border-white/10">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <app.icon size={20} className="text-primary" />
                        {app.title} Demo
                      </DialogTitle>
                    </DialogHeader>
                    <div className="flex-1 bg-black/40 rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
                      <div className="text-center space-y-4">
                        <div className="text-primary animate-pulse flex justify-center"><Code size={48} /></div>
                        <p className="text-muted-foreground italic">Demo environment loading...</p>
                        <p className="text-xs text-muted-foreground px-12">
                          This is an interactive mock for the {app.title}. In the production environment, a functional mini-app would be rendered here via React Component or Iframe.
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

"use client"

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Smartphone, Wind, Brain } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { WeatherDemo } from '../demos/WeatherDemo';
import { AlgoDemo } from '../demos/AlgoDemo';
import { GlassmorphismDemo } from '../demos/GlassmorphismDemo';

const miniApps = [
  {
    title: 'Weather Glance',
    icon: Wind,
    description: 'Real-time weather data visualization mock with dynamic state.',
    color: 'bg-blue-500',
    component: WeatherDemo
  },
  {
    title: 'Algo Solver',
    icon: Brain,
    description: 'Animated visualization of sorting algorithms (Bubble Sort).',
    color: 'bg-purple-500',
    component: AlgoDemo
  },
  {
    title: 'Glassmorphism Gen',
    icon: Smartphone,
    description: 'Real-time CSS glassmorphism generator with live preview.',
    color: 'bg-pink-500',
    component: GlassmorphismDemo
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
            <Card key={idx} className="glass-card group overflow-hidden border-white/5 flex flex-col h-full">
              <div className={`h-2 w-full ${app.color}`} />
              <CardHeader className="text-center flex-grow">
                <div className={`w-16 h-16 rounded-2xl ${app.color}/10 mx-auto flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <app.icon size={32} />
                </div>
                <CardTitle className="text-2xl font-bold">{app.title}</CardTitle>
                <p className="text-muted-foreground text-sm mt-2">{app.description}</p>
              </CardHeader>
              <CardContent className="flex justify-center pb-8">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="rounded-full border-primary/30 text-primary hover:bg-primary/10 transition-all">
                      Launch Demo <Play size={16} className="ml-2 fill-current" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl min-h-[500px] glass-card border-white/10 p-0 overflow-hidden">
                    <DialogHeader className="p-6 border-b border-white/5">
                      <DialogTitle className="flex items-center gap-2">
                        <app.icon size={20} className="text-primary" />
                        {app.title} Demo
                      </DialogTitle>
                    </DialogHeader>
                    <div className="w-full flex-1 min-h-[400px]">
                       <app.component />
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

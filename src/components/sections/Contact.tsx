"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Github, Linkedin, Twitter, Mail, MessageSquare, Send } from 'lucide-react';
import { portfolioData } from '@/lib/portfolio-data';

export const Contact = () => {
  const { personalInfo } = portfolioData;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="py-24 overflow-hidden relative">
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-primary/10 blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold font-headline">Let's <span className="text-gradient">Collaborate</span></h2>
            <p className="text-muted-foreground text-lg max-w-md">
              Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and creative ideas.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email me at</div>
                <a href={`mailto:${personalInfo.email}`} className="text-lg font-medium hover:text-primary transition-colors">{personalInfo.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <MessageSquare size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Social presence</div>
                <div className="flex items-center gap-4 mt-1">
                  <a href={personalInfo.github} target="_blank" className="hover:text-primary transition-colors"><Github size={20} /></a>
                  <a href={personalInfo.linkedin} target="_blank" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
                  <a href={personalInfo.twitter} target="_blank" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-8 rounded-3xl purple-glow">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Your Name</label>
                <Input placeholder="John Doe" className="bg-white/5 border-white/10 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Email Address</label>
                <Input type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 focus:border-primary/50" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Subject</label>
              <Input placeholder="Project Inquiry" className="bg-white/5 border-white/10 focus:border-primary/50" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Your Message</label>
              <Textarea placeholder="Tell me about your project..." className="min-h-[150px] bg-white/5 border-white/10 focus:border-primary/50 resize-none" />
            </div>
            <Button size="lg" className="w-full h-14 font-bold rounded-xl bg-primary hover:scale-[1.02] transition-all">
              Send Message <Send className="ml-2" size={18} />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

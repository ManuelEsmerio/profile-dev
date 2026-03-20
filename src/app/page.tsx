import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { AboutMe } from '@/components/sections/AboutMe';
import { TechStack } from '@/components/sections/TechStack';
import { Projects } from '@/components/sections/Projects';
import { InteractiveDemos } from '@/components/sections/InteractiveDemos';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import { Toaster } from '@/components/ui/toaster';
import { portfolioData } from '@/lib/portfolio-data';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <AboutMe />
      <TechStack />
      <Projects />
      <InteractiveDemos />
      <Experience />
      <Contact />
      
      <footer className="py-12 border-t border-white/5 text-center text-muted-foreground">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-headline font-bold text-xl text-foreground">DevShowcase</div>
          <p className="text-sm">© {new Date().getFullYear()} {portfolioData.personalInfo.name}. Crafted with precision and passion.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
      <Toaster />
    </main>
  );
}

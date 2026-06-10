import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare, Flame, CheckCircle, Smartphone } from 'lucide-react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CodePlayground from './components/CodePlayground';
import ContactSection from './components/ContactSection';
import { contactInformation } from './data/portfolioData';

export default function App() {
  const [avatarImage, setAvatarImage] = useState<string>('/src/assets/images/developer_avatar_1781098815891.png');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleAvatarChange = (newSrc: string) => {
    setAvatarImage(newSrc);
  };

  const cleanPhone = contactInformation.phone.replace(/[^0-9]/g, '');
  const contactWhatsApp = `https://wa.me/${cleanPhone}?text=Hi%20Farhan,%20discussing%20a%20Shopify%20project.`;

  return (
    <div className="bg-[#0a0a0a] text-zinc-100 min-h-screen font-sans flex flex-col justify-between selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* Sticky Header Progress Navigation */}
      <Navigation />

      {/* Main Single Page Layout Container */}
      <main className="flex-grow">
        
        {/* Animated Hero Section with custom image state mapping */}
        <HeroSection onImageUpdate={handleAvatarChange} />

        {/* Dynamic highlights of e-commerce values */}
        <AboutSection />

        {/* Skill Matrix and Code comment auditor */}
        <SkillsSection />

        {/* Portfolio Showcases Catalog (client sites + partner sandbox pre-loaders) */}
        <ProjectsSection />

        {/* Highly Interactive Custom Liquid & JS Playroom */}
        <CodePlayground />

        {/* Secure consultation/booking form with custom rate estimation */}
        <ContactSection />

      </main>

      {/* Elegant, Professional and Minimal Footer (Anti-AI-slop compliance) */}
      <footer className="bg-[#050505] border-t border-zinc-900 py-12 relative z-10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Branding Columns */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-mono text-emerald-400 font-bold text-xs">
                  MF
                </div>
                <span className="font-sans font-semibold text-zinc-200 uppercase tracking-widest text-xs">Muhammad Farhan</span>
              </div>
              <p className="text-zinc-500 text-xxs leading-relaxed max-w-sm font-sans">
                Expert Shopify Developer crafting elite, fast Online Store 2.0 experiences directly inside Liquid and ES6 JS. Zero app billing bloat, pixel-perfect e-commerce translations.
              </p>
            </div>

            {/* Quick Directory list */}
            <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-xxs font-mono text-zinc-550">
              <div className="w-full text-zinc-400 font-bold uppercase tracking-wider mb-1 font-sans">Index Directories</div>
              <a href="#home" className="hover:text-emerald-400 transition-colors">/home</a>
              <a href="#experience" className="hover:text-emerald-400 transition-colors">/highlights</a>
              <a href="#skills" className="hover:text-emerald-400 transition-colors">/skills</a>
              <a href="#portfolio" className="hover:text-emerald-400 transition-colors">/showroom</a>
              <a href="#playroom" className="hover:text-emerald-400 transition-colors">/playroom</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">/contact</a>
            </div>

            {/* Micro Tech badges */}
            <div className="md:col-span-3 text-left md:text-right space-y-2">
              <span className="block text-[8px] font-mono text-zinc-600 uppercase tracking-widest">SYSTEM SPECIFICATIONS</span>
              <div className="flex flex-wrap md:justify-end gap-1.5">
                <span className="text-[9px] font-mono text-zinc-400 px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-900">React 19</span>
                <span className="text-[9px] font-mono text-zinc-400 px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-900">Vite + HMR</span>
                <span className="text-[9px] font-mono text-emerald-400 px-2 py-0.5 rounded-md bg-emerald-950/20 border border-emerald-900/40">Tailwind css</span>
              </div>
              <p className="text-[10px] text-zinc-650 mt-1 font-sans">
                © {new Date().getFullYear()} Farhan. All rights reserved.
              </p>
            </div>

          </div>
        </div>
      </footer>

      {/* Floating Action Controls */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        {/* WhatsApp Float */}
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          href={contactWhatsApp}
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-zinc-100 hover:bg-white text-black flex items-center justify-center shadow-lg hover:shadow-emerald-500/10 transition-all cursor-pointer group hover:scale-105"
          title="Direct WhatsApp Urgent Connect"
        >
          <MessageSquare className="w-5 h-5 fill-black" />
        </motion.a>

        {/* Scroll To Top float */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-zinc-950 hover:bg-zinc-900 text-emerald-400 border border-zinc-900 hover:border-emerald-500/30 flex items-center justify-center shadow-lg transition-all cursor-pointer group active:scale-95"
              title="Return to topmost screen"
            >
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}

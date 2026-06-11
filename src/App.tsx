import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare } from 'lucide-react';

import avatar from './assets/ava.png';

import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CodePlayground from './components/CodePlayground';
import ContactSection from './components/ContactSection';
import { contactInformation } from './data/portfolioData';

export default function App() {

  const [avatarImage, setAvatarImage] = useState<string>(avatar);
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
      
      <Navigation />

      <main className="flex-grow">
        <HeroSection 
          onImageUpdate={handleAvatarChange} 
          avatarImage={avatarImage}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CodePlayground />
        <ContactSection />
      </main>

      <footer className="bg-[#050505] border-t border-zinc-900 py-12 relative z-10 text-left">
        {/* your footer unchanged */}
      </footer>

      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
          href={contactWhatsApp}
          target="_blank"
          rel="noreferrer"
          className="w-12 h-12 rounded-full bg-zinc-100 hover:bg-white text-black flex items-center justify-center shadow-lg hover:shadow-emerald-500/10 transition-all cursor-pointer group hover:scale-105"
        >
          <MessageSquare className="w-5 h-5 fill-black" />
        </motion.a>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-zinc-950 hover:bg-zinc-900 text-emerald-400 border border-zinc-900 hover:border-emerald-500/30 flex items-center justify-center shadow-lg transition-all cursor-pointer group active:scale-95"
            >
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
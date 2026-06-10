import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code, Grid, Monitor, Phone, Award, Layers } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home', icon: Layers },
    { id: 'experience', label: 'Highlights', icon: Award },
    { id: 'skills', label: 'Skills', icon: Grid },
    { id: 'portfolio', label: 'Showroom', icon: Monitor },
    { id: 'playroom', label: 'Playroom', icon: Code },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background blur toggle
      setIsScrolled(window.scrollY > 20);

      // Scroll progress computation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Active section listener
      const sections = ['home', 'experience', 'skills', 'portfolio', 'playroom', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-zinc-900 shadow-md py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-emerald-500 transition-all duration-75" style={{ width: `${scrollProgress}%` }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('home')} 
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="font-mono text-white font-bold text-xs">MF</span>
              </div>
              <div className="text-left">
                <span className="block text-white font-semibold text-sm tracking-tight uppercase font-display">Muhammad Farhan.</span>
                <span className="block text-[9px] text-emerald-400 font-mono uppercase tracking-widest leading-none">Shopify Developer</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative py-1.5 px-3.5 rounded-full text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                      isActive 
                        ? 'text-white bg-zinc-900 border border-zinc-800' 
                        : 'text-zinc-400 hover:text-white border border-transparent'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-zinc-500'}`} />
                    {item.label}
                    {isActive && (
                      <motion.span 
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-emerald-400 rounded-full mx-3"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}

              <button
                onClick={() => scrollToSection('contact')}
                className="ml-3 px-5 py-2 bg-zinc-100 hover:bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full transition-all active:scale-95 cursor-pointer"
              >
                Hire Me
              </button>
            </nav>

            {/* Mobile menu toggle button */}
            <div className="flex md:hidden items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-colors"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed right-0 top-0 bottom-0 w-72 bg-[#0a0a0a] border-l border-zinc-900 z-50 p-6 flex flex-col pt-24"
            >
              <div className="mb-8">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-emerald-400 mb-2">QUICK NAVIGATION</span>
                <h4 className="font-display font-bold text-white text-lg">Portfolio Index</h4>
              </div>

              <div className="space-y-2 flex-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center gap-3 transition-colors text-left ${
                        isActive 
                          ? 'text-white bg-zinc-900 border border-zinc-800' 
                          : 'text-zinc-400 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-zinc-500" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-zinc-900 mt-auto">
                <p className="text-[10px] font-mono text-zinc-650 mb-4 uppercase">Direct Contact</p>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3 rounded-full bg-zinc-100 hover:bg-white text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Initiate Booking
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

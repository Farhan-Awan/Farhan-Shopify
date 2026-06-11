import React from 'react';
import { motion } from 'motion/react';
import { Flame, ArrowRight, Compass, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import AvatarCustomizer from './AvatarCustomizer';

interface HeroSectionProps {
  onImageUpdate: (src: string) => void;
  avatarImage?: string; // added to accept image from App
}

export default function HeroSection({ onImageUpdate, avatarImage }: HeroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen pt-28 pb-16 flex items-center relative overflow-hidden bg-radial from-emerald-950/15 via-transparent to-transparent">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-25" />

      {/* Radiant Glow Orb */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-600/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Batch */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Flame className="w-3.5 h-3.5 fill-emerald-400 animate-pulse" />
              <span className="font-mono text-[9px] font-semibold tracking-widest uppercase">Open for High-End Projects • 2026</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={itemVariants} className="font-sans font-light text-5xl sm:text-6xl lg:text-7xl text-white tracking-tighter leading-[1.0] mb-4">
              Custom. Clean. Fast. <br/>
              <span className="italic font-serif text-emerald-400"> Shopify Developer</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p variants={itemVariants} className="text-zinc-400 text-sm sm:text-base max-w-lg leading-relaxed font-sans">
              Hi, I'm <strong className="text-white font-semibold">Muhammad Farhan</strong>. I build premium, pixel-perfect, and ultra-high speed Shopify e-commerce engines from custom designs—fully coded <span className="text-emerald-405 font-medium font-mono">without heavy application bloat</span> to keep your site running at blazing speeds.
            </motion.p>

            {/* Core Pillars Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 max-w-md pt-2">
              <div className="flex gap-2.5 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900/30 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-200">Bespoke Customizers</h4>
                  <p className="text-[10px] text-zinc-400">Personalize products app-free</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900/30 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-200">Multi-Domain Architect</h4>
                  <p className="text-[10px] text-zinc-400">One store, multiple domain grids</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900/30 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-200">Wholesale B2B/B2C</h4>
                  <p className="text-[10px] text-zinc-400">Integrated pricing & portals</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <div className="w-8 h-8 rounded-lg bg-zinc-900/30 border border-zinc-800 flex items-center justify-center text-emerald-400 shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-zinc-200">Figma to Dev Perfect</h4>
                  <p className="text-[10px] text-zinc-400">Hand-coded responsive liquid</p>
                </div>
              </div>
            </motion.div>

            {/* Buttons Row */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => handleScrollToSection('portfolio')}
                className="px-5 py-3 bg-zinc-100 hover:bg-white text-black text-xs font-bold uppercase tracking-widest rounded-full transition-all flex items-center gap-2 shadow-md active:scale-95 cursor-pointer"
              >
                Browse Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              <button
                onClick={() => handleScrollToSection('contact')}
                className="px-5 py-3 bg-transparent hover:bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-100 font-bold uppercase tracking-widest rounded-full transition-all active:scale-95 cursor-pointer"
              >
                Let's Talk Shopify
              </button>
            </motion.div>

            {/* Mini Trust Stats */}
            <motion.div variants={itemVariants} className="pt-6 border-t border-zinc-900 max-w-sm flex items-center justify-between font-mono text-[10px] text-zinc-500 leading-tight">
              <div>
                <span className="block text-lg font-bold font-display text-white">12+</span>
                <span>GLOBAL BRANDS</span>
              </div>
              <div className="h-6 w-[1px] bg-zinc-900" />
              <div>
                <span className="block text-lg font-bold font-display text-white">100%</span>
                <span>LIQUID SPEED</span>
              </div>
              <div className="h-6 w-[1px] bg-zinc-900" />
              <div>
                <span className="block text-lg font-bold font-display text-white">0</span>
                <span>SAAS APP FLUFF</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive Profile Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <AvatarCustomizer onImageChange={onImageUpdate} initialImage={avatarImage} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

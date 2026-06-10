import React from 'react';
import { motion } from 'motion/react';
import { Award, Zap, Code2, Rocket, ArrowRight } from 'lucide-react';
import { highlightsData } from '../data/portfolioData';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    whileInView: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 100, damping: 20 } 
    }
  };

  return (
    <section id="experience" className="py-24 relative bg-[#0a0a0a] border-b border-zinc-900">
      {/* Background shapes */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-emerald-700/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Value Proposition</span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl text-white mt-2 tracking-tight">
            Why Handcoded Shopify Solutions?
          </h2>
          <div className="w-12 h-[1px] bg-zinc-800 mx-auto mt-4" />
          <p className="text-zinc-400 text-sm sm:text-base mt-4 leading-relaxed font-sans">
            Most merchants clog Shopify with dozens of monthly app subscriptions that break layout flows and murder load times. I write raw, clean custom Liquid and modern JavaScript directly inside premium themes so you pay $0 in extra app fees and keep a blazingly fast storefront.
          </p>
        </div>

        {/* Highlight Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16 text-center">
          {[
            { metric: '0%', label: 'APP BILLING FLUFF', desc: 'No heavy monthly SaaS fees' },
            { metric: '< 1.8s', label: 'FIRST CONTENTFUL PAINT', desc: 'Blazing mobile storefronts' },
            { metric: '100%', label: 'FIGMA FIDELITY', desc: 'Identical, responsive pixels font-serif' },
            { metric: '1 Store', label: 'MULTI-DOMAIN SETUP', desc: 'Manage separate sites easily' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-900/30 border border-zinc-900 p-5 rounded-xl backdrop-blur-xs flex flex-col justify-center"
            >
              <div className="font-sans font-normal text-2xl sm:text-3xl text-emerald-400">{stat.metric}</div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 font-semibold mt-1">{stat.label}</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Four Core Pillars of Expertise */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="whileInView"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {highlightsData.map((hl, index) => {
            // Assign icons based on index
            const icons = [Code2, Rocket, Zap, Award];
            const Icon = icons[index] || Award;
            
            return (
              <motion.div
                key={hl.id}
                variants={cardVariants}
                whileHover={{ y: -5, borderColor: 'rgba(16, 185, 129, 0.3)' }}
                className="bg-zinc-900/10 border border-zinc-900 p-6 rounded-2xl text-left flex gap-5 transition-all duration-300 shadow-lg group relative overflow-hidden"
              >
                {/* Accent Background Pattern */}
                <div className="absolute right-0 top-0 w-24 h-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Number Badge */}
                <div className="absolute right-6 bottom-6 font-mono font-bold text-zinc-800 text-3xl select-none group-hover:text-emerald-950/45 transition-colors duration-300">
                  0{index + 1}
                </div>

                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors flex items-center justify-center text-emerald-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-semibold text-white text-base group-hover:text-emerald-300 transition-colors">
                    {hl.bullet}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-xs leading-relaxed max-w-sm">
                    {hl.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Interactive Experience Row */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 bg-zinc-900/10 border border-zinc-900/80 p-8 rounded-2xl text-left flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative"
        >
          <div className="space-y-2 max-w-2xl">
            <h4 className="font-mono font-bold text-[10px] uppercase tracking-widest text-emerald-400">Professional Summary</h4>
            <p className="text-zinc-300 text-xs sm:text-xs leading-relaxed">
              Muhammad Farhan is an experienced Shopify Developer with hands-on expertise in Shopify theme customization, Shopify Liquid, responsive design, performance optimization, and advanced configurations. Backed by solid records customizing and delivering high converting Shopify stores across 20+ projects without using costly 3rd-party apps.
            </p>
          </div>
          
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-mono text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-all flex items-center gap-2 group shrink-0"
          >
            Request Consultant
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}

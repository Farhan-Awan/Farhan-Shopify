import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Grid, Layers, Flame, Settings, Cpu, PenTool, Users, Globe, Zap, TrendingUp, ExternalLink, Monitor, Code2, Wind, Sparkles } from 'lucide-react';
import { skillCategoriesData } from '../data/portfolioData';

// Map of icons to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers, Flame, Grid, Settings, Cpu, PenTool, Users, Globe, Zap, TrendingUp, ExternalLink, Monitor, Code2, Wind, Sparkles
};

// Skill descriptive tips for interactive reader
const skillNotes: Record<string, string> = {
  'Shopify Theme Development': 'Experienced in modular architecture, customizing Dawn & premium paid designs to handle thousands of users effortlessly.',
  'Shopify Liquid Customization': 'Master of schema configurations, localization filters, theme settings parsing, and deep object handle querying.',
  'Custom Shopify Sections & Blocks': 'Crafting drag-and-drop, highly reusable custom sections matching Figma assets without code edits for standard merchants.',
  'Dawn Theme Customization': 'Lightweight template architecture extension, tailoring default checkout assets/cart states securely.',
  'Premium Shopify Theme Tuning': 'Specialized replication of paid layouts, debugging performance lag, and integrating customized animations with pure CSS/JS.',
  'Zero-App Custom Product Personalizers': 'Engineered bespoke customizer modals resolving complex canvas rendering flows directly in client browser to bypass app fees.',
  'Wholesale & Retail Multi-logic Store': 'Implemented smart customer-tagging routes, conditional pricing, and retail gateways under a unified database partition.',
  'Advanced Multi-Domain Store Setup': 'Built robust domain-aware conditional templates rendering dynamic menus and custom CSS styling maps from one admin panel.',
  'Shopify Speed Optimization': 'Achieving mobile speed scores of 90+ by compressing payloads, minifying custom resources, and optimizing image viewport sizes.',
  'Conversion-Focused Store Design': 'Placing high-density elements, cart drawer cross-sells, sticky CTA buttons, and clear social proofs to shrink checkout churn.',
  'Figma to Shopify Conversion': 'Turning strict Figma coordinates, typography, spacing ratios, and visual states into responsive front-end pages.',
  'Responsive Web Design': 'Device-fluid configurations ensuring a majestic storefront view on everything from small iPhones to wide 4K screens.',
  'Custom JavaScript & DOM Engine': 'Clean modular ES6 JavaScript handling local states, slide cart callbacks, and Shopify AJAX API queries.',
  'Tailwind CSS / modern styling': 'Blazing fast layout development using utility classes, responsive prefixes, and custom variables.',
  'Bespoke UI/UX Optimizations': 'Fine-tuning animations, transitions, margins, and dark mode triggers to elevate luxury branding.'
};

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string>('Shopify Liquid Customization');
  
  return (
    <section id="skills" className="py-24 bg-[#0a0a0a] relative border-b border-zinc-900">
      <div className="absolute top-10 right-10 w-48 h-48 bg-emerald-650/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Core Expertise</span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl text-white mt-2 tracking-tight">
            Professional Skillset
          </h2>
          <div className="w-12 h-[1px] bg-zinc-800 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Skills Matrix Columns */}
          <div className="lg:col-span-8 space-y-10">
            {skillCategoriesData.map((category) => (
              <div key={category.id} className="space-y-4">
                <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
                  <h3 className="font-mono font-bold text-xs text-zinc-400 uppercase tracking-widest">
                    {category.title}
                  </h3>
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.skills.map((skill) => {
                    const Icon = iconMap[skill.iconName] || Code2;
                    const isHovered = selectedSkill === skill.name;
                    
                    return (
                      <div
                        key={skill.name}
                        onMouseEnter={() => setSelectedSkill(skill.name)}
                        onClick={() => setSelectedSkill(skill.name)}
                        className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left relative overflow-hidden ${
                          isHovered 
                            ? 'bg-zinc-900 border-emerald-500/30' 
                            : 'bg-zinc-900/10 border-zinc-900/60 hover:bg-zinc-900/30 hover:border-zinc-805'
                        }`}
                      >
                        {/* Background subtle percentage indicator */}
                        <div 
                          className="absolute bottom-0 left-0 h-[2px] bg-emerald-500/20 transition-all duration-500" 
                          style={{ width: `${skill.level}%` }}
                        />

                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                              isHovered ? 'bg-emerald-500/15 text-emerald-400' : 'bg-zinc-900 text-zinc-500'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-semibold text-zinc-300 tracking-tight">{skill.name}</span>
                          </div>
                          <span className="font-mono text-xxs text-emerald-400 font-bold">{skill.level}%</span>
                        </div>

                        {/* Visual Slider */}
                        <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Inspector Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="bg-zinc-950/80 border border-zinc-900 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              {/* Terminal Title */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-650" />
                  <span className="font-mono text-[10px] text-zinc-500 ml-2">skills_auditor.json</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-400 font-bold">READY</span>
              </div>

              {/* Code inspector content */}
              <div className="space-y-4 text-left">
                <div className="font-mono text-xs leading-relaxed text-zinc-400">
                  <span className="text-emerald-400">const</span> <span className="text-zinc-300">skillsetAuditor</span> = &#123;
                  <div className="pl-4">
                    <span className="text-zinc-400">"active_node"</span>: <span className="text-emerald-300">"{selectedSkill}"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">"mastery_level"</span>: <span className="text-emerald-300">"{
                      skillCategoriesData
                        .flatMap(c => c.skills)
                        .find(s => s.name === selectedSkill)?.level || 95
                    }%"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">"audit_timestamp"</span>: <span className="text-emerald-300">"2026-06"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">"no_app_compliance"</span>: <span className="text-emerald-400 font-bold">true</span>
                  </div>
                  &#125;;
                </div>

                <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900">
                  <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-1">Developer Explanation:</span>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                    {skillNotes[selectedSkill] || 'Hover over any professional specialty to inspect my detailed field experience and technical qualifications.'}
                  </p>
                </div>

                <div className="text-[10px] font-mono text-zinc-600 border-t border-zinc-900 pt-3">
                  💡 Move and hover elements inside the skills matrix to audit individual categories.
                </div>
              </div>
            </div>

            {/* Quick trust guarantee card */}
            <div className="bg-gradient-to-r from-emerald-500/5 to-emerald-600/5 border border-emerald-500/10 rounded-2xl p-6 text-left">
              <h4 className="font-mono font-bold text-[10px] uppercase tracking-widest text-emerald-400 mb-2">Technical Guarantee</h4>
              <p className="text-zinc-400 text-xxs leading-relaxed">
                All customized sections are coded directly in Liquid, CSS, & Vanilla JS with strict adherence to Shopify theme templates, securing top-tier SEO grades.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

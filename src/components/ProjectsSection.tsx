import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ExternalLink, Filter, Laptop, HelpCircle, FileText, CheckCircle2, Eye, ShieldAlert, Key } from 'lucide-react';
import { projectsData, premiumThemesData, clientProjectsList } from '../data/portfolioData';
import { Project, PremiumThemeDemo } from '../types';

export default function ProjectsSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'High-End Design' | 'Figma to Shopify' | 'Custom Apps' | 'Themes Demo' | 'Previous Brands'>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = [
    { id: 'All', name: 'All Work' },
    { id: 'High-End Design', name: 'High-End Design' },
    { id: 'Custom Apps', name: 'Zero-App Modifiers' },
    { id: 'Figma to Shopify', name: 'Figma conversions' },
    { id: 'Themes Demo', name: 'Premium Themes' },
    { id: 'Previous Brands', name: 'Other Brands' }
  ];

  // Merge projects and themes for search/filter operations
  const filteredProjects = useMemo(() => {
    let result: (Project | PremiumThemeDemo)[] = [];

    if (selectedCategory === 'All') {
      result = [...projectsData, ...premiumThemesData];
    } else if (selectedCategory === 'Themes Demo') {
      result = premiumThemesData;
    } else if (selectedCategory === 'Previous Brands') {
      // These are handled separately in a clean compact grid below, but let them return empty here
      result = [];
    } else {
      result = projectsData.filter(p => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(item => {
        const nameMatch = item.name.toLowerCase().includes(q);
        const descriptionText = 'description' in item ? item.description : (item as PremiumThemeDemo).tagline;
        const descMatch = descriptionText ? descriptionText.toLowerCase().includes(q) : false;
        const tagsMatch = item.tags.some(t => t.toLowerCase().includes(q));
        return nameMatch || descMatch || tagsMatch;
      });
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const toggleExpandProject = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-[#0a0a0a] relative border-b border-zinc-900">
      {/* Background radial accent */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Shopify Showroom</span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl text-white mt-2 tracking-tight">
            Selected Work
          </h2>
          <div className="w-12 h-[1px] bg-zinc-800 mx-auto mt-4" />
          <p className="text-zinc-400 text-sm mt-4 leading-relaxed font-sans max-w-xl mx-auto">
            Live client storefronts and premium demo setups. Click "Inspect Blueprint" on any item to view custom features and specs.
          </p>
        </div>

        {/* Controls Layout */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-zinc-900/10 p-4 rounded-3xl border border-zinc-900/80 backdrop-blur-xs">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as any);
                  setExpandedProjectId(null);
                }}
                className={`py-1.5 px-3.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-zinc-100 text-black font-bold'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search projects, stack, tech tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-1.5 pl-10 pr-4 bg-zinc-950 border border-zinc-900 rounded-full text-xs text-zinc-300 placeholder-zinc-500 focus:outline-hidden focus:border-emerald-500/50 transition-colors"
            />
          </div>
        </div>

        {/* Primary Showcase Grid */}
        {selectedCategory !== 'Previous Brands' ? (
          filteredProjects.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((item) => {
                  const isThemeDemo = !('category' in item);
                  const isExpanded = expandedProjectId === item.id;
                  
                  return (
                    <motion.div
                       layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      key={item.id}
                      className={`bg-zinc-900/10 border rounded-2xl p-5 text-left flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                        isExpanded 
                          ? 'ring-1 ring-emerald-500/30 bg-zinc-900 border-zinc-800 shadow-xl' 
                          : 'border-zinc-900 hover:bg-zinc-900/20 hover:border-zinc-800 hover:shadow-lg'
                      }`}
                    >
                      {/* Brand Icon or Category Label */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-[9px] font-bold text-emerald-400 uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-550/25">
                          {isThemeDemo ? 'DEMO THEME SETUP' : (item as Project).category}
                        </span>
                        
                        {isThemeDemo && (
                          <div className="flex items-center gap-1.5 text-xxs text-emerald-300 font-mono" title="Requires preview credentials">
                            <Key className="w-3 h-3 text-emerald-400" />
                            <span>PASS: <b>{item.password}</b></span>
                          </div>
                        )}
                      </div>

                      {/* Main Title */}
                      <div className="space-y-1 mb-3">
                        <h3 className="font-sans font-semibold text-white text-base flex items-center gap-1.5 group-hover:text-emerald-400 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-zinc-400 text-xs line-clamp-2 leading-relaxed min-h-[2.5rem]">
                          {isThemeDemo ? (item as PremiumThemeDemo).tagline : (item as Project).description}
                        </p>
                      </div>

                      {/* Tags Pillbox */}
                      <div className="flex flex-wrap gap-1 mb-5">
                        {item.tags.map(tag => (
                          <span key={tag} className="text-[10px] bg-zinc-950 text-zinc-500 border border-zinc-900 px-2 py-0.5 rounded-full font-mono">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Expand & Live Links */}
                      <div className="pt-4 border-t border-zinc-900 flex items-center justify-between mt-auto">
                        <button
                          onClick={() => toggleExpandProject(item.id)}
                          className={`text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
                            isExpanded 
                              ? 'bg-[#0a0a0a] text-white border-zinc-800 cursor-pointer' 
                              : 'text-zinc-300 hover:text-white hover:border-zinc-705 bg-zinc-950 border-zinc-900'
                          }`}
                        >
                          {isExpanded ? 'Hide Blueprint' : 'Inspect Blueprint'}
                        </button>

                        <div className="flex gap-2">
                          {item.designPdfUrl && (
                            <a
                              href={item.designPdfUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="w-8 h-8 rounded-full bg-zinc-950 text-zinc-500 border border-zinc-900 hover:text-emerald-400 hover:border-emerald-500/30 flex items-center justify-center transition-colors shadow-xs"
                              title="View Layout PDF / Design File"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <a
                            href={isThemeDemo ? (item as PremiumThemeDemo).liveStoreUrl : (item as Project).websiteUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-8 h-8 rounded-full bg-zinc-950 text-zinc-500 border border-zinc-900 hover:text-emerald-400 hover:border-emerald-500/30 flex items-center justify-center transition-colors shadow-xs"
                            title="Visit Live Storefront"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Expanded Technical Blueprint */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 pt-5 border-t border-dashed border-zinc-900 space-y-4">
                              
                              <div>
                                <span className="block font-mono text-[9px] text-zinc-500 uppercase tracking-wilder mb-2">Technical Core Features:</span>
                                <ul className="space-y-1.5">
                                  {isThemeDemo ? (
                                    <li className="flex gap-2 text-xxs text-zinc-400 items-start">
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                      <span>Paid premium layout replica loaded with Shopify Dawn modifications.</span>
                                    </li>
                                  ) : (
                                    (item as Project).features.map((feat, i) => (
                                      <li key={i} className="flex gap-2 text-xxs text-zinc-400 items-start">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                        <span>{feat}</span>
                                      </li>
                                    ))
                                  )}
                                </ul>
                              </div>

                              {isThemeDemo && (
                                <div className="p-3 bg-emerald-950/20 border border-emerald-500/15 rounded-xl flex gap-2.5 items-start">
                                  <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                  <p className="text-[10px] text-emerald-300 leading-relaxed">
                                    This store is hosted on Shopify as a partner development sandbox. Use password <span className="font-bold underline">"{item.password}"</span> to bypass the password screen.
                                  </p>
                                </div>
                              )}

                              <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-900 text-xxs space-y-1.5 font-mono text-zinc-500">
                                <div className="text-emerald-400 font-bold mb-1">AUDIT STACK DETAILS</div>
                                <div>Engine: Shopify Online Store 2.0</div>
                                <div>Language: Liquid, JavaScript, HTML, CSS</div>
                                <div>Schema: JSON Section definitions</div>
                                <div>Status: Responsive & live checked</div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-12 p-8 bg-zinc-900/10 border border-zinc-900 rounded-2xl max-w-md mx-auto">
              <HelpCircle className="w-8 h-8 text-zinc-650 mx-auto mb-3" />
              <p className="text-zinc-400 text-xs font-mono font-semibold">NO MATCHING SHOWCASES FOUND</p>
              <p className="text-zinc-500 text-xxs mt-1">Try resetting the category filter or updating the query keywords.</p>
            </div>
          )
        ) : (
          /* "Previous Brands" - Compact clients list representation */
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {clientProjectsList.map((client, i) => (
              <div 
                key={i}
                className="bg-zinc-900/10 border border-zinc-900 p-5 rounded-xl text-left flex flex-col justify-between hover:bg-zinc-900/20 hover:border-zinc-805 transition-all group"
              >
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-white group-hover:text-emerald-400 transition-colors text-sm flex items-center justify-between">
                    {client.name}
                    <a 
                      href={client.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-zinc-500 hover:text-emerald-400 transition-colors"
                      title={`Visit ${client.name}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </h4>
                  <p className="text-zinc-400 text-xxs leading-relaxed">
                    {client.description}
                  </p>
                </div>
                
                <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>CLIENT CODE INTEGRATION</span>
                  <span className="text-emerald-400 font-bold">SUCCESS</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

      </div>
    </section>
  );
}

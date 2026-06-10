import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code, Flame, Play, Terminal, Sparkles, Check, Gift, Tags, Globe } from 'lucide-react';

interface CodeSnippet {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  fileName: string;
  code: string;
  description: string;
  demoTitle: string;
}

export default function CodePlayground() {
  const snippets: CodeSnippet[] = [
    {
      id: 'gift-wrap',
      title: 'No-App Gift Wrap Integration',
      icon: Gift,
      tag: 'LIQUID + JS CART AJAX',
      fileName: 'cart-gift-wrap.liquid',
      code: `{% comment %}
  Render custom checkbox to add gift wrap using AJAX API
{% endcomment %}
<div class="cart-gift-wrap bg-slate-900 border p-4 rounded-xl mt-4">
  <input 
    type="checkbox" 
    id="gift-wrapping-toggle" 
    data-wrap-variant-id="4125893674"
    {% if item_variant_present %}checked{% endif %}
  />
  <label for="gift-wrapping-toggle">Add Premium Velvet Gift Wrap (+$5.00)</label>
</div>

<script>
  document.querySelector('#gift-wrapping-toggle').addEventListener('change', async (e) => {
    const variantId = e.target.dataset.wrapVariantId;
    if (e.target.checked) {
      await fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: variantId, quantity: 1 }] })
      });
    } else {
      await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: variantId, quantity: 0 })
      });
    }
    window.location.reload(); // Instant state reload
  });
</script>`,
      description: 'Allows shoppers to instantly include premium gift packing with their order directly into the cart without adding complex monthly-fee subscription applications.',
      demoTitle: 'Velvet Gift Wrap Drawer Mockup'
    },
    {
      id: 'volume-discounts',
      title: 'Volume Multi-Tier Rates',
      icon: Tags,
      tag: 'PURE LIQUID SCHEMAS',
      fileName: 'product-bulk-discount.liquid',
      code: `{% comment %}
  Compute live wholesale discounts based on tiers configured in Schema settings
{% endcomment %}
{% assign threshold_1 = section.settings.qty_tier_1 %}
{% assign discount_1 = section.settings.discount_tier_1 %}

<div class="bulk-discount-container font-mono text-xs">
  <div class="tier-card {% if cart_qty >= threshold_1 %}active-tier{% endif %}">
    <span>Buy {{ threshold_1 }}+ items</span>
    <span class="text-emerald-400">Save {{ discount_1 }}% instantly!</span>
  </div>
</div>

{% schema %}
{
  "name": "Quantity Price Tiers",
  "settings": [
    { "type": "number", "id": "qty_tier_1", "label": "Tier 1 Qty", "default": 5 },
    { "type": "range", "id": "discount_tier_1", "min": 0, "max": 40, "step": 5, "label": "Tier 1 Discount %" }
  ]
}
{% endschema %}`,
      description: 'Calculates tier-based price reductions, providing conditional wholesale accounts dynamic visibility controls, natively embedded directly into Shopify Liquid Schemas.',
      demoTitle: 'Dynamic Bulk Pricing Selector'
    },
    {
      id: 'multi-dns',
      title: 'Domain-Based Localization',
      icon: Globe,
      tag: 'JAVASCRIPT DNS CONTROLLER',
      fileName: 'multi-domain-router.js',
      code: `/**
 * Handle different headers/menus dynamically 
 * depending on incoming public URL namespace
 */
const domainRouter = {
  init() {
    const activeDomain = window.location.hostname;
    
    if (activeDomain.includes('shopnarcannabis.com')) {
      this.applyBrandStyle('cannabis');
    } else if (activeDomain.includes('narlifestyle.com')) {
      this.applyBrandStyle('lifestyle');
    }
  },
  applyBrandStyle(brandNamespace) {
    document.body.setAttribute('data-brand-context', brandNamespace);
    const navMenu = document.querySelector(\`[data-nav-brand="\${brandNamespace}"]\`);
    if (navMenu) navMenu.classList.remove('hidden');
  }
};
document.addEventListener('DOMContentLoaded', () => domainRouter.init());`,
      description: 'Detects the current Domain Name (DNS) namespace and sets custom CSS parameters and navigation menus, safely serving multiple domains off a single Shopify storefront core.',
      demoTitle: 'Multi-Domain Simulator'
    }
  ];

  const [activeTab, setActiveTab] = useState<string>('gift-wrap');
  
  // Interactive mini demos states
  const [giftWrapEnabled, setGiftWrapEnabled] = useState<boolean>(false);
  const [discountQuantity, setDiscountQuantity] = useState<number>(1);
  const [activeDomainSim, setActiveDomainSim] = useState<'shopnarcannabis.com' | 'narlifestyle.com'>('shopnarcannabis.com');

  const selectedSnippet = snippets.find(s => s.id === activeTab) || snippets[0];
  const IconComponent = selectedSnippet.icon;

  return (
    <section id="playroom" className="py-24 bg-[#0a0a0a] relative border-b border-zinc-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-600/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Technical Playroom</span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl text-white mt-2 tracking-tight">
            Shopify Custom Code Playroom
          </h2>
          <div className="w-12 h-[1px] bg-zinc-800 mx-auto mt-4" />
          <p className="text-zinc-400 text-sm mt-4 leading-relaxed font-sans max-w-lg mx-auto">
            See exactly how I write lightweight modules without clogging stores with unnecessary heavy subscription apps. Choose a file below to run its interactive output.
          </p>
        </div>

        {/* Tab selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {snippets.map((snip) => {
            const SnipIcon = snip.icon;
            const isActive = activeTab === snip.id;
            
            return (
              <button
                key={snip.id}
                onClick={() => setActiveTab(snip.id)}
                className={`py-4 px-5 rounded-2xl border text-left cursor-pointer transition-all flex items-start gap-4 ${
                  isActive 
                    ? 'bg-zinc-900/50 border-emerald-500/30' 
                    : 'bg-zinc-900/10 border-zinc-900 hover:bg-zinc-900/30 hover:border-zinc-850'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-950 text-zinc-500'
                }`}>
                  <SnipIcon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-200">{snip.title}</h4>
                  <span className="font-mono text-[9px] text-zinc-500 block mt-0.5">{snip.tag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Editor Screen & Live Simulator Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Editor Sandbox Side */}
          <div className="lg:col-span-7 bg-[#0a0a0b]/80 border border-zinc-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-left">
            {/* Folder tab */}
            <div className="bg-[#0c0c0d] border-b border-zinc-950 px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-xxs text-zinc-300">{selectedSnippet.fileName}</span>
              </div>
              <span className="text-[10px] font-mono text-zinc-600">read-only</span>
            </div>

            {/* Code lines */}
            <div className="p-5 font-mono text-xxs leading-relaxed bg-[#0a0a0b] overflow-x-auto text-zinc-400 select-all max-h-[360px] overflow-y-auto">
              {selectedSnippet.code.split('\n').map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="text-zinc-750 w-5 text-right select-none">{i + 1}</span>
                  <pre className="text-zinc-300 font-normal whitespace-pre-wrap">{line}</pre>
                </div>
              ))}
            </div>

            {/* Footer comments */}
            <div className="p-4 bg-zinc-950/50 border-t border-zinc-900 text-xxs text-zinc-400 leading-relaxed font-sans">
              <span className="font-semibold text-zinc-200">System Analytics:</span> {selectedSnippet.description}
            </div>
          </div>

          {/* Interactive Live Simulator Side */}
          <div className="lg:col-span-4 lg:col-start-9 bg-[#0c0c0d] border border-zinc-900 rounded-2xl p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden text-left">
            
            {/* Top Bar simulated Chrome window */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-650" />
              </div>
              <div className="bg-zinc-950 font-mono text-[9px] text-zinc-400 px-4 py-1.5 rounded-full border border-zinc-900 select-none text-center truncate max-w-[180px]">
                {activeTab === 'multi-dns' ? activeDomainSim : 'dev-shopify-store.myshopify.net'}
              </div>
              <div className="w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 font-bold">
                <Terminal className="w-2.5 h-2.5" />
              </div>
            </div>

            {/* Simulator Output box representing simulated UI */}
            <div className="flex-1 flex flex-col justify-center min-h-[220px] bg-zinc-950 p-6 rounded-xl border border-zinc-900 select-none relative overflow-hidden">
              <div className="absolute top-2 right-2 flex items-center gap-1 font-mono text-[8px] text-emerald-400 font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/10">
                <Sparkles className="w-2.5 h-2.5 animate-spin" />
                <span>REAL-TIME OUTPUT</span>
              </div>

              {/* Gift Wrap interactive simulation */}
              {activeTab === 'gift-wrap' && (
                <div className="space-y-4">
                  <div className="border border-zinc-900 p-4 rounded-xl bg-zinc-900/10 text-left">
                    <h5 className="text-xs font-semibold text-zinc-300 mb-1">Standard Checkout Items</h5>
                    <div className="flex justify-between items-center text-xxs text-zinc-400 mt-2">
                      <span>1x Premium Linen Shirt</span>
                      <span className="font-mono text-zinc-200">$45.05</span>
                    </div>

                    {giftWrapEnabled && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex justify-between items-center text-xxs text-emerald-400 mt-1 font-medium bg-emerald-950/20 border border-emerald-500/10 p-1.5 rounded-md"
                      >
                        <span className="flex items-center gap-1">🎁 Custom Velvet Wrap service</span>
                        <span className="font-mono">+$5.00</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Toggle interaction */}
                  <div className="flex items-center gap-3 bg-zinc-900/20 p-3 rounded-xl border border-zinc-900 hover:border-emerald-500/30 transition-all">
                    <input 
                      type="checkbox" 
                      id="sim-wrap-toggle"
                      checked={giftWrapEnabled}
                      onChange={(e) => setGiftWrapEnabled(e.target.checked)}
                      className="w-4 h-4 accent-emerald-500 rounded-sm cursor-pointer"
                    />
                    <label htmlFor="sim-wrap-toggle" className="text-xxs font-semibold text-zinc-300 cursor-pointer">
                      Activate Luxury wrapping mock
                    </label>
                  </div>

                  <div className="flex justify-between items-center text-xs font-semibold text-zinc-200 border-t border-zinc-900 pt-3">
                    <span>Simulated Subtotal:</span>
                    <span className="font-mono text-emerald-400">${giftWrapEnabled ? '50.05' : '45.05'}</span>
                  </div>
                </div>
              )}

              {/* Volume Discount interactive simulation */}
              {activeTab === 'volume-discounts' && (
                <div className="space-y-4">
                  <div className="border border-zinc-900 p-3.5 rounded-xl bg-zinc-900/10 space-y-2">
                    <div className="flex justify-between text-xxxs text-zinc-550 font-mono">
                      <span>BULK DISCOUNT CRITERIA</span>
                      <span>ACTIVE SCHEMA SETTINGS</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-xxs">
                      <div className={`p-2 rounded-lg border font-mono ${discountQuantity < 3 ? 'bg-zinc-950 text-zinc-500 border-zinc-900' : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'}`}>
                        <div className="font-bold">Tier 1</div>
                        <div>3+ items</div>
                        <div className="text-[9px] font-bold">5% OFF</div>
                      </div>
                      <div className={`p-2 rounded-lg border font-mono ${discountQuantity >= 3 && discountQuantity < 10 ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' : discountQuantity >= 10 ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' : 'bg-zinc-950 text-zinc-500 border-zinc-900'}`}>
                        <div className="font-bold">Tier 2</div>
                        <div>10+ items</div>
                        <div className="text-[9px] font-bold">15% OFF</div>
                      </div>
                      <div className={`p-2 rounded-lg border font-mono ${discountQuantity >= 20 ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' : 'bg-zinc-950 text-zinc-500 border-zinc-900'}`}>
                        <div className="font-bold">Tier 3</div>
                        <div>20+ items</div>
                        <div className="text-[9px] font-bold">25% OFF</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xxs text-zinc-400">
                      <span>Adjust Checkout Quantity</span>
                      <span className="font-mono text-zinc-200 font-bold">{discountQuantity} units</span>
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="25"
                      value={discountQuantity}
                      onChange={(e) => setDiscountQuantity(parseInt(e.target.value))}
                      className="w-full accent-emerald-500 bg-zinc-905 rounded-lg appearance-none h-1.5"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs font-semibold text-zinc-250 border-t border-zinc-900 pt-2">
                    <span>Wholesale discount:</span>
                    <span className="font-mono text-emerald-400">
                      {discountQuantity < 3 ? '0%' : discountQuantity >= 3 && discountQuantity < 10 ? '5%' : discountQuantity >= 10 && discountQuantity < 20 ? '15%' : '25%'} SAVINGS
                    </span>
                  </div>
                </div>
              )}

              {/* Multi Domain simulation */}
              {activeTab === 'multi-dns' && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveDomainSim('shopnarcannabis.com')}
                      className={`flex-1 py-1.5 rounded-full font-mono text-[9px] uppercase border transition-all ${
                        activeDomainSim === 'shopnarcannabis.com'
                          ? 'bg-zinc-100 text-black border-zinc-100 font-bold'
                          : 'bg-zinc-900 text-zinc-500 border-zinc-900'
                      }`}
                    >
                      Narcannabis
                    </button>
                    <button
                      onClick={() => setActiveDomainSim('narlifestyle.com')}
                      className={`flex-1 py-1.5 rounded-full font-mono text-[9px] uppercase border transition-all ${
                        activeDomainSim === 'narlifestyle.com'
                          ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                          : 'bg-zinc-900 text-zinc-500 border-zinc-900'
                      }`}
                    >
                      Nar Lifestyle
                    </button>
                  </div>

                  <div className="p-4 rounded-xl border border-dashed transition-all duration-300 text-center" style={{
                    borderColor: activeDomainSim === 'shopnarcannabis.com' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(16, 185, 129, 0.4)',
                    background: activeDomainSim === 'shopnarcannabis.com' ? 'rgba(16, 185, 129, 0.02)' : 'rgba(16, 185, 129, 0.02)'
                  }}>
                    <div className="font-sans font-semibold text-xs uppercase tracking-wider text-zinc-250">
                      {activeDomainSim === 'shopnarcannabis.com' ? '💚 NARCANNABIS OUTLET' : '✨ NAR LIFESTYLE PORTAL'}
                    </div>
                    <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed font-sans">
                      {activeDomainSim === 'shopnarcannabis.com' 
                        ? 'Liquid is currently loading header_cannabis.liquid with custom glow branding.' 
                        : 'Liquid is currently routing header_lifestyle.liquid with elegant classic typography parameters.'}
                    </p>
                  </div>
                </div>
              )}

            </div>

            {/* Quick compiler log line */}
            <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] font-mono text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                <span>Compiler Status: Ready</span>
              </span>
              <span className="text-emerald-400 font-bold text-xxs">100% SECURE</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

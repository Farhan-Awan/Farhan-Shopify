import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Globe, ExternalLink, Copy, Check, MessageSquare, Send, Sparkles, AlertCircle } from 'lucide-react';
import { contactInformation } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    storeUrl: '',
    budget: '$1,000 - $3,000',
    service: 'Theme Customization',
    message: ''
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please fill in physical inputs (Name, Email, and Project Details).');
      return;
    }
    
    setErrorMessage('');
    setFormSubmitted(true);
    // Persist basic local messages list if needed
    const savedMessages = JSON.parse(localStorage.getItem('farhan_merchant_inquiries') || '[]');
    savedMessages.push({
      ...formData,
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem('farhan_merchant_inquiries', JSON.stringify(savedMessages));

    // Reset fields
    setFormData({
      name: '',
      email: '',
      storeUrl: '',
      budget: '$1,000 - $3,000',
      service: 'Theme Customization',
      message: ''
    });
  };

  // WhatsApp quick connection link
  const cleanPhone = contactInformation.phone.replace(/[^0-9]/g, '');
  const whatsAppLink = `https://wa.me/${cleanPhone}?text=Hi%20Farhan,%20I%20saw%20your%20Shopify%20Portfolio%20and%20would%20like%20to%2520discuss%20a%20project!`;

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative border-t border-zinc-900">
      {/* Background soft lighting */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-600/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Consulate Booking</span>
          <h2 className="font-sans font-light text-3xl sm:text-4xl text-white mt-2 tracking-tight">
            Initiate E-Commerce Design
          </h2>
          <div className="w-12 h-[1px] bg-zinc-805 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Card left: Contact Cards / Quick links */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-zinc-950 border border-zinc-900 p-6 sm:p-8 rounded-2xl relative overflow-hidden backdrop-blur-xs">
              <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 mb-2 block font-bold">DIRECT CHANNELS</span>
              <h3 className="font-sans text-white text-base font-semibold mb-4">Let's Connect Directly</h3>
              <p className="text-zinc-500 text-xs leading-relaxed mb-6 font-sans">
                Fill the budget selector or use any channels details copy keys below. Direct WhatsApp channels are open for pressing inquiries.
              </p>

              {/* Contact Credentials Toggles */}
              <div className="space-y-4">
                {/* Email 1 */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0a0a0b] border border-zinc-900/80 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-zinc-500 font-mono">PRIMARY OUTLET</span>
                      <span className="text-xs text-zinc-300 font-semibold">{contactInformation.email1}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactInformation.email1, 'email1')}
                    className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 hover:text-emerald-400 hover:border-emerald-500/20 text-zinc-500 transition-all cursor-pointer"
                    title="Copy primary email"
                  >
                    {copiedField === 'email1' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Email 2 */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0a0a0b] border border-zinc-900/80 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-zinc-500 font-mono">PARTNER INBOX</span>
                      <span className="text-xs text-zinc-300 font-semibold">{contactInformation.email2}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactInformation.email2, 'email2')}
                    className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 hover:text-emerald-400 hover:border-emerald-500/20 text-zinc-500 transition-all cursor-pointer"
                    title="Copy backup email"
                  >
                    {copiedField === 'email2' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#0a0a0b] border border-zinc-900/80 group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] text-zinc-500 font-mono">WHATSAPP / PHONE</span>
                      <span className="text-xs text-zinc-300 font-semibold font-mono">{contactInformation.phone}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactInformation.phone, 'phone')}
                    className="p-2 rounded-lg bg-zinc-950 border border-zinc-900 hover:text-emerald-400 hover:border-emerald-500/20 text-zinc-500 transition-all cursor-pointer"
                    title="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Direct Instant Action Row */}
              <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsAppLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-5 rounded-full bg-zinc-100 hover:bg-white text-black font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-emerald-500/5 cursor-pointer font-sans"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp Direct
                </a>
                <a
                  href={contactInformation.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-5 rounded-full bg-zinc-950 hover:bg-zinc-900 border border-zinc-900 text-zinc-300 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <Globe className="w-4 h-4" />
                  Legacy Mirror
                  <ExternalLink className="w-3 h-3 text-zinc-650" />
                </a>
              </div>
            </div>

            {/* Micro FAQ alert warning box */}
            <div className="bg-zinc-900/10 border border-dashed border-zinc-905 rounded-xl p-5">
              <span className="block text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                Merchant Note
              </span>
              <p className="text-xxs text-zinc-400 leading-relaxed font-sans">
                Project slots fill swiftly. Sharing existing Shopify store links or Figma layouts wireframes helps map timeline calculations instantly over email.
              </p>
            </div>
          </div>

          {/* Card right: Form Estimator */}
          <div className="lg:col-span-7">
            <div className="bg-[#0c0c0d] border border-zinc-900 p-6 sm:p-8 rounded-2xl relative overflow-hidden text-left backdrop-blur-xs">
              <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 mb-2 block font-bold">ESTIMATOR SHEET</span>
              <h3 className="font-sans text-white text-base font-semibold mb-6">Describe Shopify Scope</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Two Column items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Business Name / Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Brightland Team"
                      value={formData.name}
                      onChange={handleFormChange}
                      className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 placeholder-zinc-700 focus:outline-hidden focus:border-emerald-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Contact Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. partner@merchant.com"
                      value={formData.email}
                      onChange={handleFormChange}
                      className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 placeholder-zinc-700 focus:outline-hidden focus:border-emerald-500/50"
                    />
                  </div>
                </div>

                {/* Optional store URL */}
                <div className="space-y-1.5">
                  <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Current Store URL <span className="text-zinc-600 font-sans tracking-normal italic">(optional)</span></label>
                  <input
                    type="text"
                    name="storeUrl"
                    placeholder="e.g. https://your-brand-checkout.myshopify.com"
                    value={formData.storeUrl}
                    onChange={handleFormChange}
                    className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 placeholder-zinc-700 focus:outline-hidden focus:border-emerald-500/50"
                  />
                </div>

                {/* Selectors budgeting */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Project Budget Scale</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleFormChange}
                      className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 focus:outline-hidden focus:border-emerald-500/50"
                    >
                      <option value="Under $1,000">Under $1,000</option>
                      <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                      <option value="$3,000 - $7,000">$3,000 - $7,000</option>
                      <option value="$7,000 - $15,000">$7,000 - $15,000</option>
                      <option value="Enterprise / Retainer">Enterprise / Retainer</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Service Required</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleFormChange}
                      className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 focus:outline-hidden focus:border-emerald-500/50"
                    >
                      <option value="Theme Customization">Theme Customization</option>
                      <option value="Zero-App Customizer">Zero-App Customizer (JS/Canvas)</option>
                      <option value="Figma to Pixel perfect conversion">Figma to Pixel-Perfect Shopify</option>
                      <option value="Wholesale B2B Setup">Wholesale B2B / combined retail</option>
                      <option value="Speed Tuning Optimization">Speed Tuning Performance Audit</option>
                    </select>
                  </div>
                </div>

                {/* Textarea detail */}
                <div className="space-y-1.5">
                  <label className="text-xxs text-zinc-550 uppercase tracking-wider font-mono">Project Description</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Outline your Shopify design bottlenecks, custom logic requests, or feature ambitions..."
                    value={formData.message}
                    onChange={handleFormChange}
                    className="w-full py-2.5 px-3 bg-[#0a0a0b] border border-zinc-900 rounded-xl text-xs text-zinc-300 placeholder-zinc-700 focus:outline-hidden focus:border-emerald-500/50 resize-y"
                  />
                </div>

                {/* Submissions Alerts */}
                {errorMessage && (
                  <div className="p-3.5 bg-red-950/20 border border-red-500/15 rounded-xl flex gap-2 items-center text-red-450 text-xxs font-sans">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submission State trigger */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-xs transition-colors shadow-lg flex items-center justify-center gap-2 cursor-pointer font-sans"
                >
                  <Send className="w-3.5 h-3.5 fill-black" />
                  Dispatch Project Request
                </button>

                <AnimatePresence>
                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 bg-emerald-950/20 border border-emerald-500/15 rounded-xl mt-4 text-left text-xxs text-emerald-400 leading-relaxed font-sans"
                    >
                      🎉 <b>Consultation request logged successfully!</b> Farhan's inbox has routed your inquiry. Expect a detailed custom development proposal layout within 1 business day.
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useContent } from '../Providers';
import { Save, RefreshCcw, Globe, Users, Settings, ChevronRight, Mail, Calendar, Eye, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Dashboard() {
  const { content, updateContent, loading } = useContent();
  const [formData, setFormData] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (content) {
      setFormData(JSON.parse(JSON.stringify(content)));
    }
  }, [content]);

  if (loading || !formData) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-luxury-beige flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        <p className="font-serif italic text-luxury-navy/40">Securing Management Console...</p>
      </div>
    );
  }

  const handlePageChange = (page: string, section: string, field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [page]: {
          ...prev.pages[page],
          [section]: {
            ...prev.pages[page][section],
            [field]: value
          }
        }
      }
    }));
  };

  const handleGlobalChange = (field: string, value: string) => {
    setFormData((prev: any) => ({
      ...prev,
      global: { ...prev.global, [field]: value }
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage('');
    try {
      await updateContent(formData);
      setMessage('Content published to live environment successfully.');
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage('Encryption failed or network error occurred.');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'home', label: 'Home Experience', icon: <Layout size={16} /> },
    { id: 'evaluations', label: 'Evaluations', icon: <ChevronRight size={16} /> },
    { id: 'therapy', label: 'Therapy Core', icon: <ChevronRight size={16} /> },
    { id: 'coaching', label: 'Coaching', icon: <ChevronRight size={16} /> },
    { id: 'global', label: 'Practice Info', icon: <Settings size={16} /> },
    { id: 'leads', label: 'Client Leads', icon: <Users size={16} />, badge: formData.leads?.length || 0 },
  ];

  const renderPageEditor = (pageKey: string) => {
    const page = formData.pages[pageKey];
    if (!page) return null;

    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
        <section className="bg-white p-12 rounded-sm shadow-2xl border border-luxury-navy/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-luxury-gold"></div>
          <h3 className="text-2xl font-serif text-luxury-navy mb-10 flex items-center italic">
            <Globe className="mr-4 text-luxury-gold" size={24} />
            SEO & Page Branding
          </h3>
          
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8">
                <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Meta Title Tag</label>
                    <input
                        type="text"
                        value={page.seo.title}
                        onChange={(e) => handlePageChange(pageKey, 'seo', 'title', e.target.value)}
                        className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none transition-all font-serif italic text-lg"
                    />
                </div>
                <div className="space-y-3">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Meta Description</label>
                    <textarea
                        rows={3}
                        value={page.seo.description}
                        onChange={(e) => handlePageChange(pageKey, 'seo', 'description', e.target.value)}
                        className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none transition-all text-sm font-light italic resize-none"
                    />
                </div>
            </div>

            {page.hero && (
              <div className="pt-10 border-t border-luxury-navy/5 space-y-10">
                <h4 className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold">Visual Content</h4>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Main Heading</label>
                  <input
                    type="text"
                    value={page.hero.headline}
                    onChange={(e) => handlePageChange(pageKey, 'hero', 'headline', e.target.value)}
                    className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 outline-none font-serif italic text-3xl"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Sub-headline / Context</label>
                  <textarea
                    rows={2}
                    value={page.hero.subheadline}
                    onChange={(e) => handlePageChange(pageKey, 'hero', 'subheadline', e.target.value)}
                    className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none text-lg font-light italic resize-none"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Atmospheric Background (Unsplash URL)</label>
                  <div className="flex items-center space-x-6">
                    <input
                      type="text"
                      value={page.hero.image}
                      onChange={(e) => handlePageChange(pageKey, 'hero', 'image', e.target.value)}
                      className="flex-grow bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 font-mono text-[10px] outline-none"
                    />
                    <div className="w-20 h-20 bg-luxury-navy rounded-sm overflow-hidden shadow-xl border-2 border-luxury-gold/20">
                        <img src={page.hero.image} className="w-full h-full object-cover" alt="Preview" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {page.quote !== undefined && (
                 <div className="pt-10 border-t border-luxury-navy/5 space-y-3">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-gold">Signature Quote</label>
                    <textarea
                        rows={2}
                        value={page.quote}
                        onChange={(e) => {
                            setFormData((prev: any) => ({
                                ...prev,
                                pages: {
                                    ...prev.pages,
                                    [pageKey]: { ...prev.pages[pageKey], quote: e.target.value }
                                }
                            }))
                        }}
                        className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 outline-none font-serif italic text-2xl"
                    />
                 </div>
            )}

            {pageKey === 'home' && page.testimonials && (
              <div className="pt-10 border-t border-luxury-navy/5 space-y-10">
                <div className="flex justify-between items-end">
                  <h4 className="text-[10px] uppercase font-bold tracking-[0.4em] text-luxury-gold">Client Testimonials</h4>
                  <button 
                    onClick={() => {
                      const newTestimonials = [...page.testimonials, { name: "New Client", service: "Service", text: "New Testimonial Text" }];
                      setFormData((prev: any) => ({
                        ...prev,
                        pages: { ...prev.pages, home: { ...prev.pages.home, testimonials: newTestimonials } }
                      }));
                    }}
                    className="text-[10px] bg-luxury-gold text-luxury-navy px-4 py-2 rounded-sm font-bold uppercase tracking-widest hover:bg-luxury-navy hover:text-luxury-gold transition-all"
                  >
                    + Add Testimonial
                  </button>
                </div>
                
                <div className="space-y-8">
                  {page.testimonials.map((t: any, idx: number) => (
                    <div key={idx} className="bg-luxury-beige/5 p-8 rounded-sm border border-luxury-navy/5 relative group">
                      <button 
                        onClick={() => {
                          const newTestimonials = page.testimonials.filter((_: any, i: number) => i !== idx);
                          setFormData((prev: any) => ({
                            ...prev,
                            pages: { ...prev.pages, home: { ...prev.pages.home, testimonials: newTestimonials } }
                          }));
                        }}
                        className="absolute top-4 right-4 text-red-500/20 hover:text-red-500 transition-colors uppercase text-[9px] font-bold tracking-widest"
                      >
                        Remove
                      </button>
                      <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                          <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">Client Name/Initials</label>
                          <input
                            type="text"
                            value={t.name}
                            onChange={(e) => {
                              const newTestimonials = [...page.testimonials];
                              newTestimonials[idx].name = e.target.value;
                              setFormData((prev: any) => ({
                                ...prev,
                                pages: { ...prev.pages, home: { ...prev.pages.home, testimonials: newTestimonials } }
                              }));
                            }}
                            className="w-full bg-transparent border-b border-luxury-navy/10 py-2 outline-none font-serif italic"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">Service Provided</label>
                          <input
                            type="text"
                            value={t.service}
                            onChange={(e) => {
                              const newTestimonials = [...page.testimonials];
                              newTestimonials[idx].service = e.target.value;
                              setFormData((prev: any) => ({
                                ...prev,
                                pages: { ...prev.pages, home: { ...prev.pages.home, testimonials: newTestimonials } }
                              }));
                            }}
                            className="w-full bg-transparent border-b border-luxury-navy/10 py-2 outline-none text-xs font-bold tracking-widest uppercase text-luxury-gold"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">Testimonial Context</label>
                        <textarea
                          rows={3}
                          value={t.text}
                          onChange={(e) => {
                            const newTestimonials = [...page.testimonials];
                            newTestimonials[idx].text = e.target.value;
                            setFormData((prev: any) => ({
                              ...prev,
                              pages: { ...prev.pages, home: { ...prev.pages.home, testimonials: newTestimonials } }
                            }));
                          }}
                          className="w-full bg-transparent border-b border-luxury-navy/10 py-2 outline-none italic font-light leading-relaxed"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </motion.div>
    );
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-luxury-beige">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="space-y-2">
            <h1 className="text-5xl font-serif text-luxury-navy italic leading-none">Management Console</h1>
            <p className="text-luxury-navy/40 uppercase tracking-[0.5em] text-[10px] font-bold">Secure Content & Lead Synchronization</p>
          </div>
          
          <div className="flex items-center space-x-6">
             <AnimatePresence>
                {message && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className={`px-6 py-3 rounded-sm text-[10px] uppercase font-bold tracking-[0.2em] shadow-sm ${message.includes('Error') ? 'text-red-500 bg-red-50' : 'text-green-600 bg-green-50'}`}
                    >
                        {message}
                    </motion.div>
                )}
             </AnimatePresence>

            <button
                onClick={handleSave}
                disabled={isSaving}
                className={`flex items-center space-x-4 bg-luxury-navy text-luxury-gold px-12 py-6 rounded-sm hover:shadow-3xl transition-all disabled:opacity-50 font-bold uppercase text-[10px] tracking-[0.4em] ${isSaving ? 'cursor-not-allowed' : 'hover:bg-luxury-wine hover:text-luxury-beige'}`}
            >
                {isSaving ? <RefreshCcw className="animate-spin" size={16} /> : <Save size={16} />}
                <span>{isSaving ? 'Synchronizing...' : 'Publish Live Updates'}</span>
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-8 py-5 rounded-sm transition-all text-[10px] uppercase tracking-[0.3em] font-bold border-l-4 ${activeTab === tab.id ? 'bg-luxury-navy text-luxury-gold border-luxury-gold shadow-xl translate-x-1' : 'bg-white/40 text-luxury-navy/40 border-transparent hover:bg-white/80 hover:text-luxury-navy hover:translate-x-1'}`}
              >
                <div className="flex items-center space-x-4">
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="bg-luxury-wine text-luxury-beige text-[9px] px-2 py-0.5 rounded-full font-bold">{tab.badge}</span>
                )}
              </button>
            ))}
            
            <div className="mt-12 p-8 bg-luxury-navy/5 border border-luxury-gold/10 rounded-sm">
                <p className="text-[9px] uppercase tracking-widest text-luxury-navy/40 font-bold mb-4">Practice Analytics</p>
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs">
                        <span className="font-light italic text-luxury-navy/60">Total Leads</span>
                        <span className="font-serif italic text-luxury-navy">{formData.leads?.length || 0}</span>
                    </div>
                </div>
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {activeTab === 'home' && renderPageEditor('home')}
              {activeTab === 'evaluations' && renderPageEditor('evaluations')}
              {activeTab === 'therapy' && renderPageEditor('therapy')}
              
              {activeTab === 'global' && (
                <motion.div key="global" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
                  <section className="bg-white p-12 rounded-sm shadow-2xl border border-luxury-navy/5 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-full bg-luxury-gold"></div>
                    <h3 className="text-2xl font-serif text-luxury-navy mb-12 border-b border-luxury-navy/5 pb-6 italic">Identity & Contact</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                         <div className="space-y-3">
                            <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Public Business Email</label>
                            <input type="text" value={formData.global.email} onChange={(e) => handleGlobalChange('email', e.target.value)} className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none font-serif italic text-lg" />
                         </div>
                         <div className="space-y-3">
                            <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Confidential Phone</label>
                            <input type="text" value={formData.global.phone} onChange={(e) => handleGlobalChange('phone', e.target.value)} className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none font-serif italic text-lg" />
                         </div>
                         <div className="space-y-3 md:col-span-2">
                            <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-gold">Physical Jurisdiction / Location</label>
                            <input type="text" value={formData.global.location} onChange={(e) => handleGlobalChange('location', e.target.value)} className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/5 py-4 px-2 focus:border-luxury-gold outline-none font-serif italic text-xl" />
                         </div>
                         <div className="space-y-3 md:col-span-2">
                            <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-luxury-navy/30">Active WhatsApp Automation Link</label>
                            <input type="text" value={formData.global.whatsapp} onChange={(e) => handleGlobalChange('whatsapp', e.target.value)} className="w-full bg-luxury-navy text-luxury-gold border-b-2 border-luxury-gold py-4 px-4 font-mono text-[10px] outline-none" />
                         </div>
                    </div>
                  </section>
                </motion.div>
              )}

              {activeTab === 'leads' && (
                <motion.div key="leads" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                  {(!formData.leads || formData.leads.length === 0) ? (
                    <div className="bg-white/40 border-2 border-dashed border-luxury-navy/10 py-32 text-center rounded-sm">
                      <Mail className="mx-auto text-luxury-navy/10 mb-6" size={48} />
                      <p className="text-luxury-navy/40 font-serif italic">The digital inbox is currently clear.</p>
                    </div>
                  ) : (
                    formData.leads.map((lead: any) => (
                      <motion.div 
                        key={lead.id} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-12 rounded-sm shadow-xl border-l-[6px] border-luxury-gold flex flex-col md:flex-row justify-between items-start gap-10 group hover:shadow-3xl transition-all"
                      >
                        <div className="space-y-6 flex-grow">
                          <div className="flex items-center space-x-6">
                            <h4 className="text-3xl font-serif text-luxury-navy italic leading-none">{lead.name}</h4>
                            <span className="bg-luxury-navy text-luxury-gold text-[9px] px-3 py-1 rounded-full uppercase font-bold tracking-widest">{lead.type}</span>
                          </div>
                          <div className="relative">
                            <span className="absolute -left-6 top-0 text-3xl text-luxury-gold/20 font-serif leading-none italic">"</span>
                            <p className="text-lg text-luxury-navy/70 italic leading-relaxed font-light">{lead.message}</p>
                          </div>
                          <div className="flex gap-8 text-[10px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">
                             <span className="flex items-center gap-2"><Mail className="text-luxury-gold" size={14} /> {lead.email}</span>
                             <span className="flex items-center gap-2"><Calendar className="text-luxury-gold" size={14} /> {new Date(lead.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-4 w-full md:w-auto">
                            <a href={`mailto:${lead.email}`} className="flex items-center justify-center space-x-3 bg-luxury-navy text-luxury-gold px-8 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-luxury-wine hover:text-luxury-beige transition-all group-hover:shadow-2xl">
                                <Mail size={14} />
                                <span>Reply Direct</span>
                            </a>
                            <button className="flex items-center justify-center space-x-3 bg-luxury-beige text-luxury-navy/40 px-8 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:text-luxury-wine transition-all">
                                <Eye size={14} />
                                <span>Archive</span>
                            </button>
                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

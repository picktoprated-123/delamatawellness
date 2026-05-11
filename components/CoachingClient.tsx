'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, Sunrise, Mountain, Heart, RefreshCcw } from 'lucide-react';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function CoachingClient({ initialContent }: { initialContent: any }) {
  const { content } = useContent();
  const activeContent = content || initialContent;
  const page = activeContent?.pages?.coaching;
  const global = activeContent?.global;

  if (!page) return null;

  const icons = [Leaf, RefreshCcw, Heart, Sunrise, Mountain];

  return (
    <div className="pt-24 min-h-screen bg-luxury-beige">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <EditableElement page="coaching" section="hero" field="image" value={page.hero?.image} label="Hero Image URL">
            <div className="w-[120%] h-[120%] -translate-x-[10%] -translate-y-[10%] select-none">
              <img src={page.hero?.image} alt="Reflective landscape" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy/95 via-luxury-navy/80 to-transparent"></div>
            </div>
          </EditableElement>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
            <EditableElement page="coaching" section="hero" field="tag" value={page.hero?.tag} label="Hero Tag">
              <span className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block select-none">{page.hero?.tag}</span>
            </EditableElement>
            <EditableElement page="coaching" section="hero" field="headline" value={page.hero?.headline} label="Headline">
              <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 italic leading-[1.1] select-none">{page.hero?.headline}</h1>
            </EditableElement>
            <EditableElement page="coaching" section="hero" field="subheadline" value={page.hero?.subheadline} label="Sub-Headline" type="textarea">
              <p className="text-xl text-white/80 font-light leading-relaxed mb-12 select-none">{page.hero?.subheadline}</p>
            </EditableElement>
            <EditableElement page="coaching" section="cta" field="buttonUrl" value={page.cta?.buttonUrl} label="Contact Link URL">
              <a href={page.cta?.buttonUrl || global?.whatsapp} className="inline-flex items-center space-x-4 bg-luxury-gold text-luxury-navy px-10 py-5 rounded-sm hover:-translate-y-1 transition-all duration-300 font-bold uppercase text-[10px] tracking-widest group shadow-2xl select-none">
                <span>{page.cta?.buttonText || 'Book a Discovery Call'}</span>
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </EditableElement>
          </motion.div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-luxury-wine text-luxury-beige">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="w-10 h-1 bg-luxury-gold mx-auto mb-10"></div>
            <EditableElement page="coaching" section="" field="quote" value={page.quote} label="Signature Quote" type="textarea">
                <h3 className="text-3xl md:text-5xl font-serif italic text-luxury-beige/90 leading-relaxed select-none">"{page.quote}"</h3>
            </EditableElement>
        </div>
      </section>

      {/* Framework Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-24 max-w-3xl mx-auto space-y-6">
            <EditableElement page="coaching" section="" field="servicesTitle" value={page.servicesTitle} label="Framework Title">
              <h2 className="text-4xl md:text-5xl font-serif text-luxury-navy italic select-none">{page.servicesTitle}</h2>
            </EditableElement>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {(page.services || []).map((service: any, i: number) => {
              const Icon = icons[i % icons.length];
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-luxury-beige/30 p-10 rounded-sm border border-luxury-navy/5 text-center group hover:bg-luxury-navy hover:text-luxury-beige transition-all duration-300"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-luxury-navy text-luxury-gold flex items-center justify-center mb-6 group-hover:bg-luxury-gold group-hover:text-luxury-navy transition-colors">
                    <Icon size={24} />
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-4">{service.title}</h4>
                  <p className="text-sm opacity-70 font-light leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-32 bg-luxury-navy text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <EditableElement page="coaching" section="cta" field="tag" value={page.cta?.tag} label="CTA Tag">
            <p className="text-luxury-gold uppercase tracking-[0.4em] font-bold text-[10px] select-none">{page.cta?.tag}</p>
          </EditableElement>
          <h2 className="text-4xl md:text-6xl font-serif text-white italic">Let's work together to help you heal, grow, and elevate.</h2>
          <div className="pt-8">
            <EditableElement page="coaching" section="cta" field="buttonUrl" value={page.cta?.buttonUrl} label="CTA Link">
              <a href={page.cta?.buttonUrl || global?.whatsapp} className="inline-block bg-luxury-gold text-luxury-navy px-12 py-5 rounded-sm font-bold uppercase text-[10px] tracking-widest hover:bg-white transition-all shadow-xl select-none">
                {page.cta?.buttonText || 'Book a Discovery Call'}
              </a>
            </EditableElement>
          </div>
        </div>
      </section>
    </div>
  );
}

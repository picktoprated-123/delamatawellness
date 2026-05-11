'use client';

import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Heart, Compass, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function HomeClient({ initialContent }: { initialContent: any }) {
  const { content, loading } = useContent();
  
  // Use client-side context for real-time updates from dashboard,
  // but initialContent could be used for SSR hydration if needed.
  const activeContent = content || initialContent;
  const page = activeContent?.pages?.home;
  const global = activeContent?.global;

  if (!page || !global) {
    return (
      <div className="h-screen flex items-center justify-center bg-luxury-beige">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          <div className="text-luxury-wine text-2xl font-serif italic">Clarity...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <EditableElement page="home" section="hero" field="image" value={page.hero?.image} type="image" label="Hero Background Image">
            {page.hero?.image && (
              <img
                src={page.hero.image}
                alt="Hero Background"
                className="w-full h-full object-cover grayscale-[0.3] brightness-[0.4]"
                referrerPolicy="no-referrer"
              />
            )}
          </EditableElement>
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-navy/90 via-luxury-navy/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <EditableElement page="home" section="hero" field="tag" value={page.hero?.tag} label="Hero Tagline">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-4 mb-6"
              >
                <div className="w-12 h-px bg-luxury-gold"></div>
                <span className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold font-sans select-none">{page.hero?.tag}</span>
              </motion.div>
            </EditableElement>
            
            <EditableElement page="home" section="hero" field="headline" value={page.hero?.headline} label="Hero Headline">
              <h1 className="text-5xl md:text-8xl font-serif text-luxury-beige leading-tight mb-8 select-none">
                {page.hero?.headline}
              </h1>
            </EditableElement>
            
            <EditableElement page="home" section="hero" field="subheadline" value={page.hero?.subheadline} label="Hero Sub-Headline" type="textarea">
              <p className="text-xl md:text-2xl text-luxury-beige/80 mb-10 max-w-lg leading-relaxed font-light select-none">
                {page.hero?.subheadline}
              </p>
            </EditableElement>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <EditableElement 
                page="home" 
                section="hero" 
                fields={[{ name: 'evalLinkText', label: 'Link Text' }, { name: 'evalLinkUrl', label: 'Link URL' }]} 
                values={{ evalLinkText: page.hero?.evalLinkText || 'Immigration Evaluations', evalLinkUrl: page.hero?.evalLinkUrl || '/evaluations' }}
                label="Evaluations Button"
              >
                <Link
                  href={page.hero?.evalLinkUrl || '/evaluations'}
                  className="group flex items-center justify-between bg-luxury-gold text-luxury-navy px-10 py-5 rounded-sm transition-all duration-300 hover:bg-white border border-luxury-gold shadow-2xl select-none"
                >
                  <span className="text-xs uppercase tracking-widest font-bold">{page.hero?.evalLinkText || 'Immigration Evaluations'}</span>
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </EditableElement>
              
              <EditableElement 
                page="home" 
                section="hero" 
                fields={[{ name: 'therapyLinkText', label: 'Link Text' }, { name: 'therapyLinkUrl', label: 'Link URL' }]} 
                values={{ therapyLinkText: page.hero?.therapyLinkText || 'Psychotherapy', therapyLinkUrl: page.hero?.therapyLinkUrl || '/therapy' }}
                label="Therapy Button"
              >
                <Link
                  href={page.hero?.therapyLinkUrl || '/therapy'}
                  className="group flex items-center justify-between bg-transparent text-luxury-beige px-10 py-5 rounded-sm transition-all duration-300 hover:bg-white/10 border border-luxury-beige/30 select-none"
                >
                  <span className="text-xs uppercase tracking-widest font-bold">{page.hero?.therapyLinkText || 'Psychotherapy'}</span>
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </EditableElement>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-luxury-beige py-24 border-b border-luxury-navy/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {(page.features || []).map((feature: any, i: number) => (
              <motion.div key={i} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="flex flex-col space-y-4">
                {i === 0 && <ShieldCheck className="text-luxury-wine mb-2" size={32} />}
                {i === 1 && <Heart className="text-luxury-wine mb-2" size={32} />}
                {i === 2 && <Compass className="text-luxury-wine mb-2" size={32} />}
                
                <EditableElement page="home" section={`features.${i}`} field="title" value={feature.title} label="Feature Title">
                  <h3 className="text-2xl font-serif text-luxury-navy italic select-none">{feature.title}</h3>
                </EditableElement>
                
                <EditableElement page="home" section={`features.${i}`} field="description" value={feature.description} label="Feature Description" type="textarea">
                  <p className="text-luxury-navy/70 leading-relaxed font-light text-sm italic select-none">"{feature.description}"</p>
                </EditableElement>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 bg-luxury-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-luxury-gold/5 -skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-luxury-gold text-5xl mb-12 block">“</span>
            <EditableElement page="home" section="" field="quote" value={page.quote} label="Featured Quote" type="textarea">
              <h2 className="text-3xl md:text-5xl font-serif text-luxury-beige leading-snug font-light italic select-none">
                {page.quote}
              </h2>
            </EditableElement>
          <div className="w-16 h-px bg-luxury-gold mx-auto mt-12 mb-6"></div>
          <p className="text-luxury-beige/60 uppercase tracking-[0.2em] text-xs font-bold">Florida Licensed Provider</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-luxury-beige">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-20 space-y-4">
            <h3 className="text-[10px] uppercase font-bold tracking-[0.5em] text-luxury-gold">Clinical Trust</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-navy italic">Patient & Professional Feedback</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {(page.testimonials || []).map((testimonial: any, i: number) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white p-10 rounded-sm shadow-xl border-t-2 border-transparent hover:border-luxury-gold transition-all duration-500 hover:-translate-y-2"
              >
                <div className="space-y-6">
                  <div className="text-luxury-wine/10 scale-150 transform origin-left mb-2">“</div>
                  <p className="text-luxury-navy/80 italic font-light leading-relaxed text-lg min-h-[120px]">
                    {testimonial.text}
                  </p>
                  <div className="pt-8 border-t border-luxury-navy/5 flex justify-between items-end">
                    <div>
                      <h4 className="text-luxury-navy font-serif text-xl italic">{testimonial.name}</h4>
                      <p className="text-luxury-gold text-[9px] uppercase font-bold tracking-widest">{testimonial.service}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-luxury-wine py-24">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-10">
           <EditableElement page="home" section="cta" field="headline" value={page.cta?.headline} label="CTA Headline">
            <h3 className="text-4xl md:text-6xl font-serif text-luxury-beige tracking-tight italic select-none">{page.cta?.headline}</h3>
           </EditableElement>
           
           <div className="inline-block">
            <EditableElement 
              page="home" 
              section="cta" 
              fields={[{ name: 'buttonText', label: 'Button Text' }, { name: 'buttonUrl', label: 'Button URL' }]} 
              values={{ buttonText: page.cta?.buttonText, buttonUrl: page.cta?.buttonUrl }} 
              label="CTA Button"
            >
              <a href={page.cta?.buttonUrl || global.whatsapp} className="inline-flex bg-luxury-gold text-luxury-navy px-12 py-6 rounded-sm font-bold uppercase text-[10px] tracking-[0.4em] items-center space-x-3 hover:bg-white transition-all shadow-2xl select-none">
                <MessageCircle size={18} />
                <span>{page.cta?.buttonText}</span>
              </a>
            </EditableElement>
           </div>
        </div>
      </section>
    </div>
  );
}

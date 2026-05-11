'use client';

import { motion } from 'motion/react';
import { useContent } from '@/app/Providers';
import { 
  ArrowRight, Leaf, Brain, Flower, User, Check, 
  CloudRain, Heart, Users, Navigation, ShieldCheck, 
  Award, Globe, HeartHandshake, Quote 
} from 'lucide-react';
import EditableElement from './EditableElement';

export default function TherapyClient({ initialContent }: { initialContent: any }) {
  const { content, loading } = useContent();
  const activeContent = content || initialContent;
  const page = activeContent?.pages?.therapy;
  const global = activeContent?.global;

  if (!page || !global) {
    return (
      <div className="h-screen flex items-center justify-center bg-luxury-beige">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          <p className="text-luxury-wine italic font-serif">Loading Therapy Paths...</p>
        </div>
      </div>
    );
  }

  const introIcons = [Leaf, Brain, Flower, User];
  const specialtyIcons = [CloudRain, Heart, Users, Flower];
  const credentialIcons = [ShieldCheck, Award, Globe, HeartHandshake];

  return (
    <div className="pt-24 min-h-screen bg-luxury-beige text-luxury-navy">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-xl">
            <EditableElement page="therapy" section="hero" field="headline" value={page.hero?.headline} label="Headline" type="textarea">
              <h1 className="text-5xl md:text-7xl font-serif text-luxury-wine mb-6 leading-tight whitespace-pre-line">{page.hero?.headline}</h1>
            </EditableElement>
            <EditableElement page="therapy" section="hero" field="subheadline" value={page.hero?.subheadline} label="Sub-Headline" type="textarea">
              <p className="text-lg md:text-xl text-luxury-navy font-light leading-relaxed mb-10">{page.hero?.subheadline}</p>
            </EditableElement>
            <div className="flex flex-col sm:flex-row items-center gap-8">
              <EditableElement page="therapy" section="cta" field="buttonUrl" value={page.cta?.buttonUrl} label="Contact Link">
                <a href={page.cta?.buttonUrl || global?.whatsapp} className="inline-flex items-center space-x-4 bg-luxury-wine text-luxury-beige px-10 py-5 rounded-sm hover:-translate-y-1 transition-all duration-300 font-bold uppercase text-[10px] tracking-widest group shadow-xl">
                  <span>{page.cta?.buttonText || 'Book a Session'}</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </EditableElement>
              <EditableElement page="therapy" section="hero" field="tag" value={page.hero?.tag} label="Hero Tag">
                <div className="flex items-center space-x-3 text-luxury-navy/80 text-sm font-medium">
                  <Leaf size={18} className="text-luxury-gold" />
                  <span>{page.hero?.tag}</span>
                </div>
              </EditableElement>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="relative h-[600px] rounded-bl-[100px] overflow-hidden shadow-2xl">
            <EditableElement page="therapy" section="hero" field="image" value={page.hero?.image} label="Hero Image URL">
              <img src={page.hero?.image} alt="Therapy Space" className="w-full h-full object-cover" />
            </EditableElement>
          </motion.div>
        </div>
      </section>

      {/* Intro / Services Section */}
      <section className="py-24 border-t border-luxury-navy/10 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-20 space-y-6">
             <EditableElement page="therapy" section="intro" field="title" value={page.intro?.title} label="Intro Title">
               <h2 className="text-4xl md:text-5xl font-serif text-luxury-wine leading-tight">{page.intro?.title}</h2>
             </EditableElement>
             <EditableElement page="therapy" section="intro" field="description" value={page.intro?.description} label="Intro Description" type="textarea">
               <p className="text-lg text-luxury-navy/80 font-light leading-relaxed">{page.intro?.description}</p>
             </EditableElement>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {(page.services || []).map((service: any, i: number) => {
              const Icon = introIcons[i % introIcons.length];
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center group border-t border-transparent hover:border-luxury-gold pt-8 transition-colors"
                >
                  <div className="w-16 h-16 mx-auto rounded-full border border-luxury-navy/20 text-luxury-navy flex items-center justify-center mb-6 group-hover:bg-luxury-wine group-hover:text-luxury-beige transition-colors">
                    <Icon size={24} strokeWidth={1} />
                  </div>
                  <h4 className="text-lg font-serif mb-4 text-luxury-wine">{service.title}</h4>
                  <p className="text-sm opacity-80 font-light leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-24 bg-[#EADECB]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[700px] overflow-hidden shadow-xl rounded-tr-[100px]">
              <EditableElement page="therapy" section="approach" field="image" value={page.approach?.image} label="Approach Image">
                <img src={page.approach?.image} alt="Therapist" className="w-full h-full object-cover" />
              </EditableElement>
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl space-y-8">
              <EditableElement page="therapy" section="approach" field="title" value={page.approach?.title} label="Approach Title">
                 <h2 className="text-4xl md:text-5xl font-serif text-luxury-wine leading-tight pb-6 border-b border-luxury-navy/10 inline-block">{page.approach?.title}</h2>
              </EditableElement>
              <EditableElement page="therapy" section="approach" field="description" value={page.approach?.description} label="Approach Description" type="textarea">
                 <p className="text-lg text-luxury-navy font-light leading-relaxed mb-8">{page.approach?.description}</p>
              </EditableElement>

              <ul className="space-y-6 pt-4">
                {(page.approach?.points || []).map((point: string, i: number) => (
                  <li key={i} className="flex items-center space-x-4">
                    <Check size={20} className="text-luxury-gold flex-shrink-0" />
                    <span className="text-lg font-medium tracking-wide text-luxury-navy/90">{point}</span>
                  </li>
                ))}
              </ul>
           </motion.div>
        </div>
      </section>

      {/* Specializing In */}
      <section className="py-24 border-t border-luxury-navy/10 bg-[#FCFAF6] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-20 space-y-6">
             <EditableElement page="therapy" section="" field="specialtiesTitle" value={page.specialtiesTitle} label="Specialties Title">
               <h2 className="text-4xl md:text-5xl font-serif text-luxury-wine leading-tight">{page.specialtiesTitle}</h2>
             </EditableElement>
          </motion.div>

          {/* Added a Right side Testimonial overlay for desktop conceptually similar to the visual reference */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-8 gap-y-16">
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {(page.specialties || []).map((specialty: any, i: number) => {
                const Icon = specialtyIcons[i % specialtyIcons.length];
                return (
                    <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                    >
                    <div className="mx-auto mb-6 flex justify-center text-luxury-navy">
                        <Icon size={40} strokeWidth={1} />
                    </div>
                    <h4 className="text-lg font-serif mb-4 text-luxury-navy">{specialty.title}</h4>
                    <p className="text-sm opacity-80 font-light leading-relaxed">{specialty.description}</p>
                    </motion.div>
                );
                })}
            </div>

            {/* Testimonial Right Panel */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-luxury-wine p-10 flex flex-col justify-center text-luxury-beige rounded-sm shadow-2xl relative mt-16 lg:mt-0">
               <Quote size={40} className="text-luxury-gold mb-6 opacity-80" />
               <EditableElement page="therapy" section="testimonial" field="quote" value={page.testimonial?.quote} label="Testimonial Quote" type="textarea">
                 <p className="text-lg font-serif italic font-light leading-relaxed mb-8">"{page.testimonial?.quote}"</p>
               </EditableElement>
               <EditableElement page="therapy" section="testimonial" field="author" value={page.testimonial?.author} label="Testimonial Author">
                 <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold text-right">— {page.testimonial?.author}</p>
               </EditableElement>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 bg-[#EADECB]/40">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                <EditableElement page="therapy" section="" field="credentialsTitle" value={page.credentialsTitle} label="Credentials Title">
                    <h3 className="text-2xl font-serif text-luxury-wine whitespace-nowrap text-center lg:text-left">{page.credentialsTitle}</h3>
                </EditableElement>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-grow">
                    {(page.credentials || []).map((cred: string, i: number) => {
                        const Icon = credentialIcons[i % credentialIcons.length];
                        return (
                            <div key={i} className="flex items-center space-x-4">
                                <div className="text-luxury-gold flex-shrink-0">
                                    <Icon size={32} strokeWidth={1} />
                                </div>
                                <p className="text-xs font-medium leading-snug">{cred}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-32 bg-luxury-wine text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            {/* Optional subtle background pattern overlay */}
            <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-luxury-gold/40 via-transparent to-transparent"></div>
        </div>
        <div className="max-w-4xl mx-auto px-6 space-y-10 relative z-10">
          <EditableElement page="therapy" section="cta" field="tag" value={page.cta?.tag} label="CTA Tag">
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-beige leading-tight pb-4 border-b border-luxury-gold/30 inline-block">{page.cta?.tag}</h2>
          </EditableElement>
          <EditableElement page="therapy" section="cta" field="headline" value={page.cta?.headline} label="CTA Headline">
            <p className="text-xl text-luxury-beige/80 font-light tracking-wide">{page.cta?.headline}</p>
          </EditableElement>
          <div className="pt-8">
            <EditableElement page="therapy" section="cta" field="buttonUrl" value={page.cta?.buttonUrl} label="CTA Link">
              <a href={page.cta?.buttonUrl || global?.whatsapp} className="inline-flex items-center space-x-4 bg-luxury-beige text-luxury-wine px-12 py-5 rounded-sm font-bold uppercase text-[10px] tracking-widest hover:bg-luxury-gold hover:text-luxury-navy transition-all shadow-xl group">
                <span>{page.cta?.buttonText || 'Book a Session'}</span>
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </a>
            </EditableElement>
          </div>
        </div>
      </section>

    </div>
  );
}

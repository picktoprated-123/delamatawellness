'use client';

import { motion } from 'motion/react';
import { CheckCircle2, FileText, Scale, PhoneCall } from 'lucide-react';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function EvaluationsClient({ initialContent }: { initialContent: any }) {
  const { content, loading } = useContent();
  const activeContent = content || initialContent;
  const page = activeContent?.pages?.evaluations;
  const global = activeContent?.global;

  if (!page || !global) {
    return (
      <div className="h-screen flex items-center justify-center bg-luxury-beige">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
          <p className="text-luxury-wine italic font-serif">Loading Assessments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-luxury-beige">
      <section className="relative py-32 bg-luxury-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {page.hero?.image && (
            <img src={page.hero.image} alt="Background" className="w-full h-full object-cover" />
          )}
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <EditableElement page="evaluations" section="hero" field="tag" value={page.hero?.tag} label="Hero Tag">
              <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block italic select-none">{page.hero?.tag}</span>
            </EditableElement>
            <EditableElement page="evaluations" section="hero" field="headline" value={page.hero?.headline} label="Headline">
              <h1 className="text-5xl md:text-8xl font-serif text-luxury-beige mb-8 select-none">{page.hero?.headline}</h1>
            </EditableElement>
            
            <EditableElement page="evaluations" section="hero" field="subheadline" value={page.hero?.subheadline} label="Sub-headline" type="textarea">
              <p className="text-xl text-luxury-beige/70 max-w-2xl leading-relaxed italic font-light select-none">{page.hero?.subheadline}</p>
            </EditableElement>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-16">
            <div>
              <EditableElement page="evaluations" section="" field="servicesTitle" value={page.servicesTitle} label="Services Title">
                <h2 className="text-4xl font-serif text-luxury-navy mb-8 border-b border-luxury-navy/10 pb-4 italic select-none">{page.servicesTitle}</h2>
              </EditableElement>
              <EditableElement page="evaluations" section="" field="mainText" value={page.mainText} label="Main Description" type="textarea">
                <p className="text-luxury-navy/80 text-xl leading-relaxed mb-8 font-light italic select-none">"{page.mainText}"</p>
              </EditableElement>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(page.services || []).map((item: any, i: number) => (
                <div key={i} className="p-8 bg-white border border-luxury-navy/5 rounded-sm shadow-sm transition-all hover:shadow-xl group">
                  <CheckCircle2 className="text-luxury-gold mb-6 group-hover:scale-110 transition-transform" size={28} />
                  <EditableElement page="evaluations" section={`services.${i}`} field="title" value={item.title} label="Service Title">
                    <h4 className="text-2xl font-serif mb-4 text-luxury-navy italic select-none">{item.title}</h4>
                  </EditableElement>
                  <EditableElement page="evaluations" section={`services.${i}`} field="description" value={item.description} label="Service Description" type="textarea">
                    <p className="text-sm text-luxury-navy/60 leading-relaxed font-light select-none">{item.description}</p>
                  </EditableElement>
                </div>
              ))}
            </div>
          </div>
          
          <aside className="lg:sticky lg:top-32 space-y-10">
            <div className="bg-luxury-navy p-12 rounded-sm text-luxury-beige shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-luxury-gold/10 -rotate-45 translate-x-12 -translate-y-12"></div>
              <EditableElement page="evaluations" section="legalSection" field="title" value={page.legalSection?.title} label="Legal Section Title">
                <h3 className="text-3xl font-serif mb-8 text-luxury-gold italic select-none">{page.legalSection?.title}</h3>
              </EditableElement>
              <ul className="space-y-8">
                {(page.legalSection?.points || []).map((point: string, i: number) => (
                  <li key={i} className="flex items-start space-x-4">
                    <FileText className="mt-1 text-luxury-gold shrink-0" size={24} />
                    <EditableElement page="evaluations" section="legalSection" field={`points.${i}`} value={point} label={`Point ${i+1}`} type="textarea">
                      <span className="text-lg font-light leading-relaxed select-none">{point}</span>
                    </EditableElement>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-10 border-2 border-dashed border-luxury-navy/10 rounded-sm text-center bg-white/50">
              <EditableElement page="evaluations" section="appointment" field="headline" value={page.appointment?.headline} label="Appointment Headline">
                <h4 className="text-2xl font-serif text-luxury-navy mb-6 italic select-none">{page.appointment?.headline}</h4>
              </EditableElement>
              <EditableElement page="evaluations" section="appointment" field="tag" value={page.appointment?.tag} label="Appointment Tag">
                <p className="text-sm text-luxury-navy/50 mb-8 font-bold uppercase tracking-widest select-none">{page.appointment?.tag}</p>
              </EditableElement>
              
              <div className="inline-block w-full">
                <EditableElement 
                  page="evaluations" 
                  section="appointment" 
                  fields={[{ name: 'buttonText', label: 'Button Text' }, { name: 'buttonUrl', label: 'Button URL' }]} 
                  values={{ buttonText: page.appointment?.buttonText, buttonUrl: page.appointment?.buttonUrl }} 
                  label="Appointment Button"
                >
                  <a href={page.appointment?.buttonUrl || global.whatsapp} className="w-full flex items-center justify-center space-x-4 bg-luxury-wine text-luxury-beige py-6 rounded-sm hover:bg-luxury-navy transition-all font-bold uppercase text-xs tracking-[0.3em] shadow-xl select-none">
                    <PhoneCall size={18} />
                    <span>{page.appointment?.buttonText}</span>
                  </a>
                </EditableElement>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function ContactClient({ initialContent }: { initialContent: any }) {
  const { content, submitLead } = useContent();
  const activeContent = content || initialContent;
  const page = activeContent?.pages?.contact;
  const global = activeContent?.global;
  
  const [formData, setFormData] = useState({ name: '', email: '', type: 'Therapy', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  if (!page || !global) return (
    <div className="h-screen flex items-center justify-center bg-luxury-beige">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin"></div>
        <p className="text-luxury-navy font-serif italic text-xl">Connecting...</p>
      </div>
    </div>
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitLead(formData);
      setStatus('Message delivered successfully. I will respond to your inquiry personally.');
      setFormData({ name: '', email: '', type: 'Therapy', message: '' });
      setTimeout(() => setStatus(''), 8000);
    } catch (error) {
      setStatus('An error occurred. Please try connecting via WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-luxury-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <EditableElement page="contact" section="" field="tag" value={page.tag} label="Page Tag">
              <span className="text-luxury-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-6 block select-none">{page.tag}</span>
            </EditableElement>
            <EditableElement page="contact" section="" field="headline" value={page.headline} label="Headline">
              <h1 className="text-6xl md:text-8xl font-serif text-luxury-navy mb-10 leading-[0.9] italic select-none">{page.headline}</h1>
            </EditableElement>
            <EditableElement page="contact" section="" field="subheadline" value={page.subheadline} label="Sub-Headline" type="textarea">
              <p className="text-2xl text-luxury-navy/60 mb-16 font-light leading-relaxed max-w-lg italic select-none">
                "{page.subheadline}"
              </p>
            </EditableElement>

            <div className="grid grid-cols-1 gap-12">
              <div className="flex items-center space-x-8 group">
                <div className="w-16 h-16 rounded-sm bg-luxury-gold/10 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-navy group-hover:text-luxury-gold transition-all duration-500 shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-navy/30 font-bold mb-2">Direct Email</p>
                  <EditableElement section="" field="email" value={global.email} label="Global Email">
                     <a href={`mailto:${global.email}`} className="text-xl text-luxury-navy font-serif italic hover:text-luxury-gold transition-colors block select-none">{global.email}</a>
                  </EditableElement>
                </div>
              </div>
              
              <div className="flex items-center space-x-8 group">
                <div className="w-16 h-16 rounded-sm bg-luxury-gold/10 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-navy group-hover:text-luxury-gold transition-all duration-500 shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-navy/30 font-bold mb-2">Confidential Line / WhatsApp</p>
                  <EditableElement section="" field="phone" value={global.phone} label="Global Phone">
                   <a href={`tel:${global.phone}`} className="text-xl text-luxury-navy font-serif italic hover:text-luxury-gold transition-colors block select-none">{global.phone}</a>
                  </EditableElement>
                </div>
              </div>

              <div className="flex items-center space-x-8 group">
                <div className="w-16 h-16 rounded-sm bg-luxury-gold/10 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-navy group-hover:text-luxury-gold transition-all duration-500 shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-luxury-navy/30 font-bold mb-2">Location</p>
                  <EditableElement section="" field="location" value={global.location} label="Global Location">
                    <p className="text-xl text-luxury-navy font-serif italic select-none">{global.location}</p>
                  </EditableElement>
                </div>
              </div>
            </div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="mt-20 p-10 bg-luxury-navy rounded-sm text-luxury-beige shadow-3xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 -rotate-45 translate-x-16 -translate-y-16"></div>
                <EditableElement page="contact" section="whatsappBox" field="tag" value={page.whatsappBox?.tag} label="WhatsApp Box Tag">
                  <p className="text-[10px] text-luxury-gold uppercase tracking-[0.4em] font-bold flex items-center gap-3 mb-4 select-none">
                      <MessageSquare size={16} /> {page.whatsappBox?.tag}
                  </p>
                </EditableElement>
                <EditableElement page="contact" section="whatsappBox" field="headline" value={page.whatsappBox?.headline} label="WhatsApp Box Headline">
                  <a href={global.whatsapp} className="text-3xl font-serif block hover:text-luxury-gold transition-colors italic select-none">{page.whatsappBox?.headline}</a>
                </EditableElement>
                <EditableElement page="contact" section="whatsappBox" field="subheadline" value={page.whatsappBox?.subheadline} label="WhatsApp Box Sub-Headline" type="textarea">
                  <p className="text-xs text-luxury-beige/40 mt-4 font-light select-none">{page.whatsappBox?.subheadline}</p>
                </EditableElement>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }} 
            className="bg-white p-12 md:p-20 rounded-sm shadow-3xl border border-luxury-navy/5 relative"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-luxury-gold"></div>
            <EditableElement page="contact" section="form" field="headline" value={page.form?.headline} label="Form Headline">
              <h2 className="text-3xl font-serif text-luxury-navy mb-12 italic border-b border-luxury-navy/5 pb-6 select-none">{page.form?.headline}</h2>
            </EditableElement>
            
            <form action="https://api.web3forms.com/submit" method="POST" className="space-y-10">
              <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY_HERE" />
              <input type="hidden" name="subject" value="New Inquiry from Delamata Wellness Website" />
              <input type="hidden" name="redirect" value="https://web3forms.com/success" />
              
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-navy/40">Full Name</label>
                <input name="name" required type="text" className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/10 py-5 px-2 outline-none focus:border-luxury-gold transition-all text-luxury-navy italic" placeholder="How may I address you?" />
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-navy/40">Email Address</label>
                <input name="email" required type="email" className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/10 py-5 px-2 outline-none focus:border-luxury-gold transition-all text-luxury-navy italic" placeholder="For my direct reply" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-navy/40">Inquiry Area</label>
                    <select name="type" className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/10 py-5 px-2 outline-none focus:border-luxury-gold transition-all text-luxury-navy appearance-none font-serif italic">
                    <option>Immigration Evaluation</option>
                    <option>Psychotherapy</option>
                    <option>Professional Coaching</option>
                    <option>Expert Consultation</option>
                    </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-navy/40">Clinical Context</label>
                <textarea name="message" required rows={5} className="w-full bg-luxury-beige/10 border-b-2 border-luxury-navy/10 py-5 px-2 outline-none focus:border-luxury-gold transition-all text-luxury-navy resize-none italic" placeholder="Briefly describe your needs or case type..." />
              </div>

              <button type="submit" className="w-full bg-luxury-navy text-luxury-gold py-8 rounded-sm font-bold uppercase text-[10px] tracking-[0.5em] flex items-center justify-center space-x-4 hover:bg-luxury-wine hover:text-luxury-beige transition-all shadow-2xl">
                <span><Send size={18} /></span> <span>Submit Confidential Form</span>
              </button>
            </form>
            <p className="mt-8 text-[9px] uppercase tracking-[0.2em] font-bold text-center text-luxury-navy/30">
                (Developer Note: Replace YOUR_WEB3FORMS_ACCESS_KEY_HERE with your free key from web3forms.com)
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

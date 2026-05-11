'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function Footer() {
  const { content } = useContent();
  const global = content?.global;

  if (!global) return null;

  return (
    <footer className="bg-luxury-navy text-luxury-beige pt-24 pb-12 border-t border-luxury-gold/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-8">
            <Link href="/" className="flex flex-col">
              <EditableElement section="" field="brandName" value={global.brandName || 'Clarity & Healing'} label="Brand Name">
                <span className="text-3xl font-serif text-luxury-gold tracking-tight italic select-none">{global.brandName || 'Clarity & Healing'}</span>
              </EditableElement>
              <span className="text-[10px] uppercase tracking-[0.6em] text-luxury-beige/40 font-bold mt-2">Florida Psychological Excellence</span>
            </Link>
            <div className="flex space-x-6 text-luxury-gold/50">
              <EditableElement 
                section="social" 
                fields={[{ name: 'linkedIn', label: 'LinkedIn URL' }, { name: 'instagram', label: 'Instagram URL' }]} 
                values={{ linkedIn: global.social?.linkedIn, instagram: global.social?.instagram }}
                label="Social Links"
              >
                <div className="flex space-x-6 select-none">
                  <a href={global.social?.linkedIn} className="hover:text-luxury-gold transition-colors"><Linkedin size={20} /></a>
                  <a href={global.social?.instagram} className="hover:text-luxury-gold transition-colors"><Instagram size={20} /></a>
                </div>
              </EditableElement>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-gold italic">The Practice</h4>
            <ul className="space-y-4">
              <li>
                <EditableElement section="footer" field="evaluationsLabel" value={global.footer?.evaluationsLabel || 'Immigration Evaluations'} label="Evaluations Link Label">
                  <Link href="/evaluations" className="text-sm text-luxury-beige/60 hover:text-luxury-gold transition-colors select-none">{global.footer?.evaluationsLabel || 'Immigration Evaluations'}</Link>
                </EditableElement>
              </li>
              <li>
                <EditableElement section="footer" field="therapyLabel" value={global.footer?.therapyLabel || 'Therapy'} label="Therapy Link Label">
                  <Link href="/therapy" className="text-sm text-luxury-beige/60 hover:text-luxury-gold transition-colors select-none">{global.footer?.therapyLabel || 'Therapy'}</Link>
                </EditableElement>
              </li>
              <li>
                <EditableElement section="footer" field="coachingLabel" value={global.footer?.coachingLabel || 'Coaching'} label="Coaching Link Label">
                  <Link href="/coaching" className="text-sm text-luxury-beige/60 hover:text-luxury-gold transition-colors select-none">{global.footer?.coachingLabel || 'Coaching'}</Link>
                </EditableElement>
              </li>
              <li>
                <EditableElement section="footer" field="contactLabel" value={global.footer?.contactLabel || 'Contact'} label="Contact Link Label">
                  <Link href="/contact" className="text-sm text-luxury-beige/60 hover:text-luxury-gold transition-colors select-none">{global.footer?.contactLabel || 'Contact'}</Link>
                </EditableElement>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-gold italic">Connect Directly</h4>
            <ul className="space-y-6">
              <li className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-luxury-gold"><Mail size={16} /></div>
                <EditableElement section="" field="email" value={global.email} label="Global Email">
                  <span className="text-sm text-luxury-beige/80 select-none">{global.email}</span>
                </EditableElement>
              </li>
              <li className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-luxury-gold"><Phone size={16} /></div>
                <EditableElement section="" field="phone" value={global.phone} label="Global Phone">
                  <span className="text-sm text-luxury-beige/80 select-none">{global.phone}</span>
                </EditableElement>
              </li>
              <li className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-luxury-gold"><MapPin size={16} /></div>
                <EditableElement section="" field="location" value={global.location} label="Global Location">
                  <span className="text-sm text-luxury-beige/80 select-none">{global.location}</span>
                </EditableElement>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-luxury-beige/30 space-y-4 md:space-y-0 text-center md:text-left">
          <p>© 2024 {global.brandName || 'Clarity & Healing'} Psychotherapy. Licensed Florida Provider.</p>
          <div className="flex space-x-8">
            <Link href="/privacy" className="hover:text-luxury-beige">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-luxury-beige">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

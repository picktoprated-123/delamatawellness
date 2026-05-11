'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useContent } from '../app/Providers';
import EditableElement from './EditableElement';

export default function Navbar() {
  const { content } = useContent();
  const global = content?.global;
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!global) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-luxury-navy/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex flex-col">
            <EditableElement section="" field="brandName" value={global.brandName || 'Clarity & Healing'} label="Brand Name">
              <span className="text-2xl font-serif text-luxury-beige tracking-tighter leading-none select-none">{global.brandName || 'Clarity & Healing'}</span>
            </EditableElement>
            <span className="text-[8px] uppercase tracking-[0.5em] text-luxury-gold font-bold mt-1">Psychological Services</span>
          </Link>

          <div className="hidden md:flex items-center space-x-12">
            <EditableElement section="header" field="evaluationsLabel" value={global.header?.evaluationsLabel || 'Evaluations'} label="Evaluations Link">
              <Link
                href="/evaluations"
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 select-none ${pathname === '/evaluations' ? 'text-luxury-gold' : 'text-luxury-beige/70 hover:text-luxury-gold'}`}
              >
                {global.header?.evaluationsLabel || 'Evaluations'}
              </Link>
            </EditableElement>

            <EditableElement section="header" field="therapyLabel" value={global.header?.therapyLabel || 'Therapy'} label="Therapy Link">
              <Link
                href="/therapy"
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 select-none ${pathname === '/therapy' ? 'text-luxury-gold' : 'text-luxury-beige/70 hover:text-luxury-gold'}`}
              >
                {global.header?.therapyLabel || 'Therapy'}
              </Link>
            </EditableElement>

            <EditableElement section="header" field="coachingLabel" value={global.header?.coachingLabel || 'Coaching'} label="Coaching Link">
              <Link
                href="/coaching"
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 select-none ${pathname === '/coaching' ? 'text-luxury-gold' : 'text-luxury-beige/70 hover:text-luxury-gold'}`}
              >
                {global.header?.coachingLabel || 'Coaching'}
              </Link>
            </EditableElement>

            <EditableElement section="header" field="contactLabel" value={global.header?.contactLabel || 'Contact'} label="Contact Link">
              <Link
                href="/contact"
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 select-none ${pathname === '/contact' ? 'text-luxury-gold' : 'text-luxury-beige/70 hover:text-luxury-gold'}`}
              >
                {global.header?.contactLabel || 'Contact'}
              </Link>
            </EditableElement>

            <EditableElement 
              section="" 
              fields={[{ name: 'whatsapp', label: 'WhatsApp URL' }]} 
              values={{ whatsapp: global.whatsapp }}
              label="WhatsApp Link"
            >
              <a 
                href={global.whatsapp}
                className="bg-luxury-gold text-luxury-navy px-6 py-3 rounded-sm font-bold uppercase text-[10px] tracking-widest hover:bg-luxury-beige transition-all shadow-lg select-none"
              >
                WhatsApp
              </a>
            </EditableElement>
          </div>
        </div>
      </div>
    </nav>
  );
}

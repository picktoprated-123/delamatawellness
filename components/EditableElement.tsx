'use client';

import React, { useState, useEffect } from 'react';
import { Pencil, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent } from '../app/Providers';

interface FieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'textarea' | 'image' | 'url';
}

interface EditableElementProps {
  section: string;
  fields?: FieldConfig[]; // For multi-field components like buttons
  field?: string; // For single field components
  value?: string; // For single field
  values?: { [key: string]: string }; // For multi-field
  label?: string;
  type?: 'text' | 'textarea' | 'image';
  children: React.ReactNode;
  page?: string;
}

export default function EditableElement({ section, field, value, values, fields, label, type = 'text', children, page }: EditableElementProps) {
  const { isEditMode, content, updateContent } = useContent();
  const [isOpen, setIsOpen] = useState(false);
  const [editValues, setEditValues] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (fields && values) {
        setEditValues(values);
      } else if (field && value !== undefined) {
        setEditValues({ [field]: value });
      }
    }
  }, [isOpen, value, values, field, fields]);

  const handleSave = async () => {
    if (!content) return;
    setIsLoading(true);
    
    // Create deep copy
    const newContent = JSON.parse(JSON.stringify(content));
    
    const setDeep = (obj: any, pathStr: string, val: any) => {
      const keys = pathStr.split('.');
      const lastKey = keys.pop();
      const lastObj = keys.reduce((o, key) => {
        if (!o[key]) o[key] = {};
        return o[key];
      }, obj);
      if (lastKey) lastObj[lastKey] = val;
    };

    const targetBase = page ? newContent.pages[page] : newContent.global;
    if (page && !newContent.pages[page]) newContent.pages[page] = {};

    Object.entries(editValues).forEach(([k, v]) => {
      const fullPath = section ? `${section}.${k}` : k;
      setDeep(targetBase, fullPath, v);
    });

    try {
      await updateContent(newContent);
      setIsOpen(false);
    } catch (error) {
      console.error('Update failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isEditMode) return <>{children}</>;

  const activeFields = fields || (field ? [{ name: field, label: label || field, type }] : []);

  return (
    <div 
      className="relative border border-dashed border-luxury-gold/30 hover:bg-luxury-gold/5 transition-all cursor-pointer rounded-sm p-1" 
      onClick={(e) => { 
        e.preventDefault();
        e.stopPropagation(); 
        setIsOpen(true); 
      }}
    >
      <div className="absolute -top-3 -right-3 bg-luxury-gold text-luxury-navy w-8 h-8 rounded-full flex items-center justify-center shadow-2xl z-30 ring-2 ring-white">
        <Pencil size={14} />
      </div>
      <div className="pointer-events-none">
        {children}
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-luxury-navy/60 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-xl p-8 rounded-sm shadow-3xl border border-luxury-gold/20"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-serif italic text-2xl text-luxury-navy">{label || 'Edit Element'}</h3>
                <button onClick={() => setIsOpen(false)} className="text-luxury-navy/40 hover:text-luxury-navy"><X size={20} /></button>
              </div>

              <div className="space-y-6">
                {activeFields.map((f) => (
                  <div key={f.name} className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">
                      {f.label}
                    </label>
                    {f.type === 'textarea' ? (
                      <textarea
                        className="w-full bg-luxury-beige/10 border-b-2 border-luxury-gold py-4 px-2 outline-none font-serif italic text-lg resize-none"
                        rows={4}
                        value={editValues[f.name] || ''}
                        onChange={(e) => setEditValues({ ...editValues, [f.name]: e.target.value })}
                      />
                    ) : (
                      <input
                        type="text"
                        className="w-full bg-luxury-beige/10 border-b-2 border-luxury-gold py-4 px-2 outline-none font-serif italic text-lg"
                        value={editValues[f.name] || ''}
                        onChange={(e) => setEditValues({ ...editValues, [f.name]: e.target.value })}
                      />
                    )}
                  </div>
                ))}

                {activeFields.some(f => f.type === 'image') && (
                  <div className="w-full aspect-video rounded-sm overflow-hidden border border-luxury-gold/20 shadow-xl">
                    <img src={editValues[activeFields.find(f => f.type === 'image')?.name || ''] || ''} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <button 
                    disabled={isLoading}
                    onClick={handleSave}
                    className="flex-grow bg-luxury-navy text-luxury-gold py-4 font-bold uppercase text-[10px] tracking-widest hover:bg-luxury-wine transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {isLoading ? 'Saving...' : <><Save size={16} /> Save Changes</>}
                  </button>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="px-8 bg-luxury-beige text-luxury-navy/40 py-4 font-bold uppercase text-[10px] tracking-widest hover:text-luxury-navy transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

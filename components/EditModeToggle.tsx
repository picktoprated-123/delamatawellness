'use client';

import { Settings, Eye, Lock, Unlock, LogOut } from 'lucide-react';
import { useContent } from '../app/Providers';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function EditModeToggle() {
  const { isEditMode, setIsEditMode, isAdmin, login, logout } = useContent();
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleToggle = () => {
    if (!isAdmin) {
      setShowLogin(true);
      return;
    }
    setIsEditMode(!isEditMode);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(password);
    if (success) {
      setShowLogin(false);
      setPassword('');
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end space-y-4">
        {isAdmin && (
          <button
            onClick={logout}
            className="flex items-center space-x-2 bg-luxury-navy/80 backdrop-blur-sm text-luxury-gold/50 hover:text-luxury-gold px-4 py-2 rounded-full text-[8px] uppercase tracking-widest transition-all"
          >
            <LogOut size={12} />
            <span>Logout Admin</span>
          </button>
        )}
        
        <button
          onClick={handleToggle}
          className={`flex items-center space-x-3 px-6 py-4 rounded-full shadow-3xl transition-all duration-500 font-bold uppercase text-[10px] tracking-widest ${isEditMode ? 'bg-luxury-gold text-luxury-navy ring-4 ring-luxury-gold/20' : 'bg-luxury-navy text-luxury-gold hover:bg-luxury-wine'}`}
        >
          {isEditMode ? (
            <>
              <Eye size={16} />
              <span>Finish Editing</span>
            </>
          ) : (
            <>
              {isAdmin ? <Unlock size={16} className="animate-spin-slow" /> : <Lock size={16} />}
              <span>{isAdmin ? 'Edit Mode' : 'Admin Login'}</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-luxury-navy/80 backdrop-blur-md" onClick={() => setShowLogin(false)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-12 rounded-sm max-w-md w-full shadow-4xl border border-luxury-gold/20"
            >
              <h2 className="text-3xl font-serif text-luxury-navy mb-4 italic">Administrator Access</h2>
              <p className="text-luxury-navy/60 text-sm mb-8 font-light italic">Please enter your credentials to enable editing capabilities.</p>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-luxury-navy/30">Password</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    className={`w-full bg-luxury-beige/10 border-b-2 ${error ? 'border-red-500' : 'border-luxury-gold'} py-4 px-2 outline-none font-serif italic text-lg`}
                    placeholder="••••••••"
                  />
                  {error && <p className="text-red-500 text-[10px] uppercase font-bold tracking-widest mt-2">Incorrect credentials</p>}
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button 
                    type="submit"
                    className="flex-grow bg-luxury-navy text-luxury-gold py-4 font-bold uppercase text-[10px] tracking-widest hover:bg-luxury-wine transition-all flex items-center justify-center gap-3"
                  >
                    Authorize Access
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowLogin(false)}
                    className="px-8 bg-luxury-beige text-luxury-navy/40 py-4 font-bold uppercase text-[10px] tracking-widest hover:text-luxury-navy transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

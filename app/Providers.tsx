'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ContentData {
  pages: {
    [key: string]: any;
  };
  global: {
    brandName?: string;
    email: string;
    phone: string;
    whatsapp: string;
    location: string;
    social: { linkedIn: string; instagram: string };
    [key: string]: any;
  };
  leads?: any[];
}

interface ContentContextType {
  content: ContentData | null;
  updateContent: (newContent: ContentData) => Promise<void>;
  submitLead: (leadData: any) => Promise<void>;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  isAdmin: boolean;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export function Providers({ children, initialContent }: { children: ReactNode, initialContent?: ContentData | null }) {
  const [content, setContent] = useState<ContentData | null>(initialContent || null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(!initialContent);

  useEffect(() => {
    const adminStatus = localStorage.getItem('is_admin') === 'true';
    setIsAdmin(adminStatus);
  }, []);

  const login = async (password: string) => {
    // In a real app, this would be an API call
    // For now, using a simple check against a hardcoded "clarity2024" or similar
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('is_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    setIsEditMode(false);
    localStorage.removeItem('is_admin');
  };

  const fetchContent = async () => {
    try {
      const response = await fetch('/api/content');
      const data = await response.json();
      setContent(data);
    } catch (error) {
      console.error('Failed to fetch content:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const updateContent = async (newContent: ContentData) => {
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newContent),
      });
      if (response.ok) {
        setContent(newContent);
      }
    } catch (error) {
      console.error('Failed to update content:', error);
    }
  };

  const submitLead = async (leadData: any) => {
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadData),
      });
      fetchContent();
    } catch (error) {
      console.error('Failed to submit lead:', error);
    }
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, submitLead, isEditMode, setIsEditMode, isAdmin, login, logout, loading }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
}

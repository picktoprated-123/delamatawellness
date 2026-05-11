import { Metadata } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import ContactClient from '@/components/ContactClient';

async function getContent() {
  const CONTENT_FILE = path.join(process.cwd(), 'content.json');
  try {
    const data = await fs.readFile(CONTENT_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  const page = content?.pages?.contact;
  
  return {
    title: page?.seo?.title || 'Contact | Clarity & Healing',
    description: page?.seo?.description || 'Schedule a consultation for immigration evaluations or therapy in Florida.',
  };
}

export default async function Page() {
  const content = await getContent();
  return <ContactClient initialContent={content} />;
}

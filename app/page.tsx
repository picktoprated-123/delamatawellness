import { Metadata } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import HomeClient from '../components/HomeClient';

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
  const page = content?.pages?.home;
  
  return {
    title: page?.seo?.title || 'Clarity & Healing',
    description: page?.seo?.description || 'Professional Psychological Services in Florida',
  };
}

export default async function Page() {
  const content = await getContent();
  return <HomeClient initialContent={content} />;
}

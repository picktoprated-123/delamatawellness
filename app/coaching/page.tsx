import { Metadata } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import CoachingClient from '@/components/CoachingClient';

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
  const page = content?.pages?.coaching;
  
  return {
    title: page?.seo?.title || 'Root to Elevate Coaching | Delamata Wellness',
    description: page?.seo?.description || 'A transformative coaching experience for women.',
  };
}

export default async function Page() {
  const content = await getContent();
  return <CoachingClient initialContent={content} />;
}

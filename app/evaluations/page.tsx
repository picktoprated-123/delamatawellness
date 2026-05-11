import { Metadata } from 'next';
import { promises as fs } from 'fs';
import path from 'path';
import EvaluationsClient from '@/components/EvaluationsClient';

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
  const page = content?.pages?.evaluations;
  
  return {
    title: page?.seo?.title || 'Immigration Evaluations | Clarity & Healing',
    description: page?.seo?.description || 'Attorney-focused psychological evaluations in Florida.',
  };
}

export default async function Page() {
  const content = await getContent();
  return <EvaluationsClient initialContent={content} />;
}

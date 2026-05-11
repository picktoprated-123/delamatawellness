import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Providers } from './Providers';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EditModeToggle from '../components/EditModeToggle';

import { promises as fs } from 'fs';
import path from 'path';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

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
  const global = content?.global;
  
  return {
    title: {
      default: global?.brandName || 'Clarity & Healing | Professional Psychological Services',
      template: `%s | ${global?.brandName || 'Clarity & Healing'}`,
    },
    description: 'Premium personal brand for immigration evaluations and therapy in Florida.',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: process.env.APP_URL || 'https://example.com',
        siteName: global?.brandName || 'Clarity & Healing',
        title: global?.brandName || 'Clarity & Healing | Professional Psychological Services',
        description: 'Premium personal brand for immigration evaluations and therapy in Florida.',
    },
    twitter: {
        card: 'summary_large_image',
        title: global?.brandName || 'Clarity & Healing',
        description: 'Premium personal brand for immigration evaluations and therapy in Florida.',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const content = await getContent();

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <Providers initialContent={content}>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
            <EditModeToggle />
          </div>
        </Providers>
      </body>
    </html>
  );
}

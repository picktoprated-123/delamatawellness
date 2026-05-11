import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const CONTENT_FILE = path.join(process.cwd(), 'content.json');

const defaultContent = {
  pages: {
    home: {
      seo: { title: "Clarity & Healing | Professional Psychological Services", description: "Premium personal brand for immigration evaluations and therapy in Florida." },
      hero: { headline: "Clarity. Healing. Direction.", subheadline: "Therapy & Specialized Immigration Psychological Evaluations for the Florida community.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop" },
      quote: "Providing expert clinical insight where legal processes and psychological well-being intersect."
    },
    evaluations: {
      seo: { title: "Immigration Evaluations FL | Expert Psychological Reports", description: "Attorney-focused psychological evaluations for hardship, VAWA, and asylum cases in Florida." },
      hero: { headline: "Immigration Psychological Evaluations", subheadline: "Highly credible, attorney-focused assessments for Florida legal proceedings.", image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2600&auto=format&fit=crop" },
      mainText: "In the context of immigration law, a detailed and professional psychological evaluation can be the deciding factor in a case. My evaluations are designed to meet the high standards of U.S. Citizenship and Immigration Services (USCIS)."
    },
    therapy: {
      seo: { title: "Therapy for Professionals | Clarity & Healing Florida", description: "Specialized therapy for high-performing professionals and trauma recovery." },
      hero: { headline: "Therapy for the Modern Professional", subheadline: "Navigating complexities with clinical precision.", image: "https://images.unsplash.com/photo-1516589174184-c685266d4af4?q=80&w=2574&auto=format&fit=crop" }
    },
    contact: {
      seo: { title: "Contact Clarity & Healing | Schedule a Consultation", description: "Get in touch for immigration evaluations or therapy sessions in Florida." }
    }
  },
  global: {
    email: "contact@clarityandhealing.com",
    phone: "+1 (305) 555-0123",
    whatsapp: "https://wa.me/your-number",
    location: "Florida (In-Person & Remote)",
    social: { linkedIn: "#", instagram: "#" }
  },
  leads: []
};

async function ensureFile() {
  try {
    await fs.access(CONTENT_FILE);
  } catch {
    await fs.writeFile(CONTENT_FILE, JSON.stringify(defaultContent, null, 2));
  }
}

export async function GET() {
  await ensureFile();
  try {
    const data = await fs.readFile(CONTENT_FILE, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read content' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newContent = await request.json();
    await fs.writeFile(CONTENT_FILE, JSON.stringify(newContent, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update content' }, { status: 500 });
  }
}

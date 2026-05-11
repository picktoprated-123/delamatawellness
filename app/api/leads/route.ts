import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const CONTENT_FILE = path.join(process.cwd(), 'content.json');

export async function POST(request: Request) {
  try {
    const lead = await request.json();
    const dataString = await fs.readFile(CONTENT_FILE, 'utf-8');
    const data = JSON.parse(dataString);
    
    const newLead = {
      ...lead,
      id: Date.now(),
      date: new Date().toISOString()
    };
    
    data.leads = [newLead, ...(data.leads || [])];
    await fs.writeFile(CONTENT_FILE, JSON.stringify(data, null, 2));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 });
  }
}

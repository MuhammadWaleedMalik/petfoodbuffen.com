import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import Settings from '@/models/Settings';

async function isAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return false;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any;
    return decoded.role === 'admin';
  } catch {
    return false;
  }
}

// GET settings
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  await dbConnect();
  let settings = await Settings.findOne({});
  if (!settings) {
    settings = await Settings.create({});
  }
  return NextResponse.json({ settings }, { status: 200 });
}

// PUT update settings
export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  const body = await req.json();
  await dbConnect();
  let settings = await Settings.findOne({});
  if (!settings) {
    settings = await Settings.create(body);
  } else {
    Object.assign(settings, body);
    await settings.save();
  }
  return NextResponse.json({ message: 'Settings updated', settings }, { status: 200 });
}

import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Settings from '@/models/Settings';

// Helper: verify admin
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

// GET all users
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  await dbConnect();
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  return NextResponse.json({ users }, { status: 200 });
}

// DELETE a user
export async function DELETE(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  const { userId } = await req.json();
  await dbConnect();
  await User.findByIdAndDelete(userId);
  return NextResponse.json({ message: 'User deleted successfully' }, { status: 200 });
}

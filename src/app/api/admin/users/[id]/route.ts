import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import User from '@/models/User';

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

// PATCH: update a user's package status (suspend/activate)
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

  const { id } = await params;
  const { packageIndex, status } = await req.json();

  await dbConnect();
  const user = await User.findById(id);
  if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

  if (user.packages[packageIndex] === undefined) {
    return NextResponse.json({ message: 'Package not found' }, { status: 404 });
  }

  user.packages[packageIndex].status = status;
  await user.save();

  return NextResponse.json({ message: 'Package updated', user }, { status: 200 });
}

// DELETE: delete a user by ID
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  const { id } = await params;
  await dbConnect();
  await User.findByIdAndDelete(id);
  return NextResponse.json({ message: 'User deleted' }, { status: 200 });
}

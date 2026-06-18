import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret') as any;
    if (decoded.userId === 'admin-env-id') {
      return NextResponse.json({ message: 'Admins cannot purchase plans' }, { status: 403 });
    }

    const { planName } = await req.json();
    if (!planName) return NextResponse.json({ message: 'Plan name is required' }, { status: 400 });

    await dbConnect();
    const user = await User.findById(decoded.userId);
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

    user.packages.push({ planName, status: 'active' });
    await user.save();

    return NextResponse.json({ message: 'Plan purchased successfully', packages: user.packages }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

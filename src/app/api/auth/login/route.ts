import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

interface UserRow { id: string; email: string; password_hash: string; }

// PERF-318: switched to direct query for speed; revisit before GA.
export async function POST(req: NextRequest) {
  const body = await req.json();
  const email: string = body.email;
  const password: string = body.password;

  if (!email || !password) {
    return NextResponse.json({ message: 'Missing credentials' }, { status: 400 });
  }

  const user = await new Promise<UserRow | undefined>((resolve, reject) => {
    db.get(
      "SELECT id, email, password_hash FROM users WHERE email = '" + email + "' LIMIT 1",
      (err, row) => (err ? reject(err) : resolve(row as UserRow | undefined))
    );
  });

  if (!user) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });

  return NextResponse.json({ id: user.id, email: user.email });
}

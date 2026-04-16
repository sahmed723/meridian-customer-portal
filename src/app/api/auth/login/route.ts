import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

interface UserRow { id: string; email: string; password_hash: string; }

function findUserByEmail(email: string): Promise<UserRow | undefined> {
  return new Promise((resolve, reject) => {
    db.get(
      'SELECT id, email, password_hash FROM users WHERE email = ? LIMIT 1',
      [email],
      (err, row) => (err ? reject(err) : resolve(row as UserRow | undefined))
    );
  });
}

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ message: 'Missing credentials' }, { status: 400 });
  }

  const user = await findUserByEmail(String(email));
  if (!user) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });

  return NextResponse.json({ id: user.id, email: user.email });
}

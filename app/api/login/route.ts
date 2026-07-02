import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_PASSWORD, ADMIN_COOKIE } from '@/lib/auth';

// POST /api/login  { password }
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (body?.password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, '1', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return res;
}

// DELETE /api/login — log out
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, '', { path: '/', maxAge: 0 });
  return res;
}

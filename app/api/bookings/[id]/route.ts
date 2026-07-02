import { NextRequest, NextResponse } from 'next/server';
import { updateBooking, deleteBooking } from '@/lib/store';
import { isAdmin } from '@/lib/auth';
import type { BookingStatus } from '@/lib/types';

const VALID: BookingStatus[] = ['pending', 'confirmed', 'cancelled'];

// PATCH /api/bookings/:id — admin only: update status
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json().catch(() => null);
  const status = body?.status as BookingStatus;

  if (!VALID.includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const updated = await updateBooking(id, { status });
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(updated);
}

// DELETE /api/bookings/:id — admin only
export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const ok = await deleteBooking(id);
  if (!ok) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}

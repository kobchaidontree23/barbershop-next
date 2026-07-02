import { NextRequest, NextResponse } from 'next/server';
import { takenSlots } from '@/lib/store';
import { TIME_SLOTS } from '@/lib/data';

// GET /api/availability?date=YYYY-MM-DD&barber=id — public
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date');
  const barber = searchParams.get('barber') || 'any';

  if (!date) {
    return NextResponse.json({ error: 'date is required' }, { status: 400 });
  }

  const taken = await takenSlots(date, barber);
  const available = TIME_SLOTS.filter((t) => !taken.includes(t));
  return NextResponse.json({ date, barber, all: TIME_SLOTS, taken, available });
}

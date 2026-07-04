/* ============================================================
   Daily SMS reminders — called by Vercel Cron (see vercel.json).
   Sends a reminder to every customer with a non-cancelled booking
   TODAY (Asia/Bangkok) that hasn't been reminded yet.
   Protected by CRON_SECRET (Vercel sends it automatically).
   ============================================================ */
import { NextRequest, NextResponse } from 'next/server';
import { readBookings, updateBooking } from '@/lib/store';
import { sendSMS, reminderMessage, smsConfigured } from '@/lib/sms';

export const dynamic = 'force-dynamic';

function todayInBangkok(): string {
  // en-CA gives YYYY-MM-DD
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });
}

export async function GET(req: NextRequest) {
  // Vercel Cron sends "Authorization: Bearer <CRON_SECRET>" when set
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!smsConfigured()) {
    return NextResponse.json({ ok: true, skipped: 'SMS not configured', sent: 0 });
  }

  const today = todayInBangkok();
  const bookings = await readBookings();
  const due = bookings.filter(
    (b) => b.date === today && b.status !== 'cancelled' && !b.reminderSent
  );

  let sent = 0;
  for (const b of due) {
    const ok = await sendSMS(b.phone, reminderMessage(b));
    if (ok) {
      await updateBooking(b.id, { reminderSent: true });
      sent++;
    }
  }

  return NextResponse.json({ ok: true, date: today, candidates: due.length, sent });
}

import { NextRequest, NextResponse } from 'next/server';
import { addBooking, readBookings, takenSlots } from '@/lib/store';
import { getService, getBarber } from '@/lib/data';
import { isAdmin } from '@/lib/auth';
import { sendSMS, confirmationMessage } from '@/lib/sms';
import type { Booking } from '@/lib/types';

// GET /api/bookings — admin only: list all bookings
export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const list = await readBookings();
  list.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  return NextResponse.json(list);
}

// POST /api/bookings — public: create a booking
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

  const { name, phone, email, serviceId, barberId, date, time } = body;

  if (!name || !phone || !serviceId || !barberId || !date || !time) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const service = getService(serviceId);
  const barber = getBarber(barberId);
  if (!service || !barber) {
    return NextResponse.json({ error: 'Unknown service or barber' }, { status: 400 });
  }

  // Prevent double-booking
  const taken = await takenSlots(date, barberId);
  if (taken.includes(time)) {
    return NextResponse.json({ error: 'That slot was just taken. Please pick another.' }, { status: 409 });
  }

  const booking: Booking = {
    id: 'BK' + Date.now().toString().slice(-8),
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: String(email || '').trim(),
    serviceId: service.id,
    serviceName: service.name.en,
    price: service.price,
    barberId: barber.id,
    barberName: barber.name,
    date,
    time,
    status: 'pending',
    createdAt: new Date().toISOString(),
    reminderSent: false,
  };

  await addBooking(booking);

  // Confirmation SMS — never blocks the booking if SMS fails/unconfigured
  sendSMS(booking.phone, confirmationMessage(booking)).catch(() => {});

  return NextResponse.json(booking, { status: 201 });
}

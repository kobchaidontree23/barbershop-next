/* ============================================================
   Postgres booking store (Vercel Postgres / Neon).
   Used in PRODUCTION when POSTGRES_URL is set.
   The `bookings` table is created automatically on first use.
   ============================================================ */
import { sql } from '@vercel/postgres';
import type { Booking } from './types';

let schemaReady: Promise<unknown> | null = null;

function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS bookings (
          id           TEXT PRIMARY KEY,
          name         TEXT NOT NULL,
          phone        TEXT NOT NULL,
          email        TEXT,
          service_id   TEXT NOT NULL,
          service_name TEXT NOT NULL,
          price        INTEGER NOT NULL,
          barber_id    TEXT NOT NULL,
          barber_name  TEXT NOT NULL,
          date         TEXT NOT NULL,
          time         TEXT NOT NULL,
          status       TEXT NOT NULL DEFAULT 'pending',
          created_at   TEXT NOT NULL
        )
      `;
      // Migration for tables created before the reminder feature
      await sql`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS reminder_sent BOOLEAN NOT NULL DEFAULT FALSE`;
    })();
  }
  return schemaReady;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function toBooking(r: any): Booking {
  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    email: r.email ?? '',
    serviceId: r.service_id,
    serviceName: r.service_name,
    price: Number(r.price),
    barberId: r.barber_id,
    barberName: r.barber_name,
    date: r.date,
    time: r.time,
    status: r.status,
    createdAt: r.created_at,
    reminderSent: !!r.reminder_sent,
  };
}

export async function readBookings(): Promise<Booking[]> {
  await ensureSchema();
  const { rows } = await sql`SELECT * FROM bookings ORDER BY date, time`;
  return rows.map(toBooking);
}

export async function addBooking(b: Booking): Promise<Booking> {
  await ensureSchema();
  await sql`
    INSERT INTO bookings
      (id, name, phone, email, service_id, service_name, price, barber_id, barber_name, date, time, status, created_at, reminder_sent)
    VALUES
      (${b.id}, ${b.name}, ${b.phone}, ${b.email}, ${b.serviceId}, ${b.serviceName}, ${b.price},
       ${b.barberId}, ${b.barberName}, ${b.date}, ${b.time}, ${b.status}, ${b.createdAt}, ${b.reminderSent ?? false})
  `;
  return b;
}

export async function updateBooking(id: string, patch: Partial<Booking>): Promise<Booking | null> {
  await ensureSchema();
  if (patch.status !== undefined) {
    const { rows } = await sql`UPDATE bookings SET status=${patch.status} WHERE id=${id} RETURNING *`;
    return rows[0] ? toBooking(rows[0]) : null;
  }
  if (patch.reminderSent !== undefined) {
    const { rows } = await sql`UPDATE bookings SET reminder_sent=${patch.reminderSent} WHERE id=${id} RETURNING *`;
    return rows[0] ? toBooking(rows[0]) : null;
  }
  const { rows } = await sql`SELECT * FROM bookings WHERE id=${id}`;
  return rows[0] ? toBooking(rows[0]) : null;
}

export async function deleteBooking(id: string): Promise<boolean> {
  await ensureSchema();
  const { rowCount } = await sql`DELETE FROM bookings WHERE id=${id}`;
  return (rowCount ?? 0) > 0;
}

export async function takenSlots(date: string, barberId: string): Promise<string[]> {
  await ensureSchema();
  const { rows } = await sql`
    SELECT time, barber_id FROM bookings WHERE date=${date} AND status <> 'cancelled'
  `;
  return rows
    .filter((r) => (barberId === 'any' ? true : r.barber_id === barberId || r.barber_id === 'any'))
    .map((r) => r.time as string);
}

/* ============================================================
   File-based booking store (JSON on disk).
   Used for LOCAL development when POSTGRES_URL is not set.
   ============================================================ */
import { promises as fs } from 'fs';
import path from 'path';
import type { Booking } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'bookings.json');

async function ensureFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, '[]', 'utf8');
  }
}

export async function readBookings(): Promise<Booking[]> {
  await ensureFile();
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    return JSON.parse(raw) as Booking[];
  } catch {
    return [];
  }
}

async function writeBookings(list: Booking[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), 'utf8');
}

export async function addBooking(b: Booking): Promise<Booking> {
  const list = await readBookings();
  list.push(b);
  await writeBookings(list);
  return b;
}

export async function updateBooking(id: string, patch: Partial<Booking>): Promise<Booking | null> {
  const list = await readBookings();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch };
  await writeBookings(list);
  return list[idx];
}

export async function deleteBooking(id: string): Promise<boolean> {
  const list = await readBookings();
  const next = list.filter((b) => b.id !== id);
  if (next.length === list.length) return false;
  await writeBookings(next);
  return true;
}

export async function takenSlots(date: string, barberId: string): Promise<string[]> {
  const list = await readBookings();
  return list
    .filter((b) => b.date === date && b.status !== 'cancelled')
    .filter((b) => (barberId === 'any' ? true : b.barberId === barberId || b.barberId === 'any'))
    .map((b) => b.time);
}

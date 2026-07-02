/* ============================================================
   Very small cookie-based admin gate.
   Set ADMIN_PASSWORD in a .env file for production.
   ============================================================ */
import { cookies } from 'next/headers';

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
export const ADMIN_COOKIE = 'sc_admin';

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === '1';
}

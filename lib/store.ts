/* ============================================================
   Booking store adapter.
   - If POSTGRES_URL is set (production on Vercel) → use Postgres.
   - Otherwise (local dev) → use a JSON file on disk.
   The rest of the app imports from here and never needs to care.
   ============================================================ */
import * as fileStore from './store-file';
import * as pgStore from './store-pg';

const usePostgres = !!process.env.POSTGRES_URL;
const impl = usePostgres ? pgStore : fileStore;

export const readBookings = impl.readBookings;
export const addBooking = impl.addBooking;
export const updateBooking = impl.updateBooking;
export const deleteBooking = impl.deleteBooking;
export const takenSlots = impl.takenSlots;

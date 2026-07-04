/* ============================================================
   SMS via Twilio REST API (no SDK dependency).
   Configure in .env / Vercel env vars:
     TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM
   If not configured, SMS is skipped silently (booking still works).
   ============================================================ */
import type { Booking } from './types';

const SID = process.env.TWILIO_ACCOUNT_SID;
const TOKEN = process.env.TWILIO_AUTH_TOKEN;
const FROM = process.env.TWILIO_FROM;

export const smsConfigured = () => !!(SID && TOKEN && FROM);

/** Convert Thai local numbers (08x…, 06x…, 09x…) to E.164 (+66…). */
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('0')) return '+66' + digits.slice(1);
  return '+' + digits;
}

export async function sendSMS(to: string, body: string): Promise<boolean> {
  if (!smsConfigured()) {
    console.log('[sms] Twilio not configured — skipping SMS to', to);
    return false;
  }
  try {
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${SID}/Messages.json`,
      {
        method: 'POST',
        headers: {
          Authorization: 'Basic ' + Buffer.from(`${SID}:${TOKEN}`).toString('base64'),
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ To: normalizePhone(to), From: FROM!, Body: body }),
      }
    );
    if (!res.ok) {
      const err = await res.text();
      console.error('[sms] Twilio error', res.status, err.slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error('[sms] send failed', e);
    return false;
  }
}

export function confirmationMessage(b: Booking): string {
  return (
    `guybarber: ยืนยันการจอง ${b.serviceName} กับ ${b.barberName} ` +
    `วันที่ ${b.date} เวลา ${b.time} น. หมายเลขอ้างอิง ${b.id}\n` +
    `Booking received: ${b.serviceName} with ${b.barberName} on ${b.date} at ${b.time}. Ref ${b.id}`
  );
}

export function reminderMessage(b: Booking): string {
  return (
    `guybarber: แจ้งเตือน! คุณมีนัด ${b.serviceName} วันนี้ เวลา ${b.time} น. กับ ${b.barberName} แล้วพบกันครับ\n` +
    `Reminder: your ${b.serviceName} appointment is today at ${b.time} with ${b.barberName}. See you soon!`
  );
}

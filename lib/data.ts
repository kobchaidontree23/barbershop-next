/* ============================================================
   Shared shop data — edit these to customize your shop
   ============================================================ */

export const SHOP = {
  name: 'Sharp & Co.',
  tagline: 'Classic cuts, modern style.',
  phone: '+66 2 123 4567',
  email: 'hello@sharpandco.example',
  address: '123 Sukhumvit Road, Bangkok 10110',
  hours: [
    { day: 'Monday', time: '10:00 – 20:00' },
    { day: 'Tuesday', time: '10:00 – 20:00' },
    { day: 'Wednesday', time: '10:00 – 20:00' },
    { day: 'Thursday', time: '10:00 – 20:00' },
    { day: 'Friday', time: '10:00 – 21:00' },
    { day: 'Saturday', time: '09:00 – 21:00' },
    { day: 'Sunday', time: 'Closed' },
  ],
};

export interface Service {
  id: string;
  name: string;
  desc: string;
  price: number;
  duration: number;
}

export const SERVICES: Service[] = [
  { id: 'classic', name: 'Classic Haircut', desc: 'Consultation, cut, and style.', price: 350, duration: 30 },
  { id: 'fade', name: 'Skin Fade', desc: 'Precision fade blended to your taste.', price: 450, duration: 45 },
  { id: 'beard', name: 'Beard Trim & Shape', desc: 'Line-up, trim, and hot towel finish.', price: 250, duration: 20 },
  { id: 'shave', name: 'Hot Towel Shave', desc: 'Traditional straight-razor shave.', price: 400, duration: 30 },
  { id: 'combo', name: 'Cut + Beard Combo', desc: 'Full haircut with beard grooming.', price: 600, duration: 60 },
  { id: 'kids', name: 'Kids Cut (under 12)', desc: 'Patient, friendly cuts for little ones.', price: 250, duration: 25 },
];

export interface Barber {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export const BARBERS: Barber[] = [
  { id: 'any', name: 'Any Barber', role: 'First available', bio: "We'll match you with the next open chair." },
  { id: 'james', name: 'James Reed', role: 'Master Barber', bio: '15 years shaping fades and classic cuts.' },
  { id: 'malee', name: 'Malee S.', role: 'Senior Barber', bio: 'Specialist in scissor work and styling.' },
  { id: 'arun', name: 'Arun K.', role: 'Barber', bio: 'Sharp line-ups and beard artistry.' },
];

export const TIME_SLOTS = [
  '10:00', '10:45', '11:30', '12:15', '13:00',
  '13:45', '14:30', '15:15', '16:00', '16:45',
  '17:30', '18:15', '19:00',
];

export const money = (n: number) => '฿' + n.toLocaleString('en-US');

export const getService = (id: string) => SERVICES.find((s) => s.id === id);
export const getBarber = (id: string) => BARBERS.find((b) => b.id === id);

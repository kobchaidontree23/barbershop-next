/* ============================================================
   Shared shop data — edit these to customize your shop.
   Text fields with { th, en, zh } are shown per selected language.
   ============================================================ */
import type { Lang } from './i18n';

export type LText = Record<Lang, string>;

export const SHOP = {
  name: 'guybarber',
  phone: '+66 2 123 4567',
  email: 'hello@guybarber.example',
  address: {
    th: '123 ถนนสุขุมวิท กรุงเทพฯ 10110',
    en: '123 Sukhumvit Road, Bangkok 10110',
    zh: '曼谷素坤逸路 123 号 10110',
  } as LText,
  hours: [
    { day: { th: 'จันทร์', en: 'Monday', zh: '周一' }, time: '10:00 – 20:00' },
    { day: { th: 'อังคาร', en: 'Tuesday', zh: '周二' }, time: '10:00 – 20:00' },
    { day: { th: 'พุธ', en: 'Wednesday', zh: '周三' }, time: '10:00 – 20:00' },
    { day: { th: 'พฤหัสบดี', en: 'Thursday', zh: '周四' }, time: '10:00 – 20:00' },
    { day: { th: 'ศุกร์', en: 'Friday', zh: '周五' }, time: '10:00 – 21:00' },
    { day: { th: 'เสาร์', en: 'Saturday', zh: '周六' }, time: '09:00 – 21:00' },
    { day: { th: 'อาทิตย์', en: 'Sunday', zh: '周日' }, time: { th: 'ปิด', en: 'Closed', zh: '休息' } as LText },
  ],
};

export interface Service {
  id: string;
  name: LText;
  desc: LText;
  price: number;
  duration: number;
}

export const SERVICES: Service[] = [
  {
    id: 'classic',
    name: { th: 'ตัดผมคลาสสิก', en: 'Classic Haircut', zh: '经典理发' },
    desc: { th: 'ปรึกษาทรง ตัด และจัดแต่ง', en: 'Consultation, cut, and style.', zh: '咨询、剪发与造型。' },
    price: 350, duration: 30,
  },
  {
    id: 'fade',
    name: { th: 'สกินเฟด', en: 'Skin Fade', zh: '光头渐变' },
    desc: { th: 'เฟดคมกริบ ไล่ระดับตามที่คุณต้องการ', en: 'Precision fade blended to your taste.', zh: '按您的喜好精准渐变。' },
    price: 450, duration: 45,
  },
  {
    id: 'beard',
    name: { th: 'เล็มและแต่งหนวดเครา', en: 'Beard Trim & Shape', zh: '修剪胡须' },
    desc: { th: 'กันขอบ เล็ม และปิดท้ายด้วยผ้าร้อน', en: 'Line-up, trim, and hot towel finish.', zh: '修边、修剪，热毛巾收尾。' },
    price: 250, duration: 20,
  },
  {
    id: 'shave',
    name: { th: 'โกนหนวดผ้าร้อน', en: 'Hot Towel Shave', zh: '热毛巾剃须' },
    desc: { th: 'โกนด้วยมีดโกนตรงแบบดั้งเดิม', en: 'Traditional straight-razor shave.', zh: '传统直剃刀剃须。' },
    price: 400, duration: 30,
  },
  {
    id: 'combo',
    name: { th: 'ตัดผม + แต่งเครา', en: 'Cut + Beard Combo', zh: '理发+修须套餐' },
    desc: { th: 'ตัดผมเต็มรูปแบบพร้อมดูแลหนวดเครา', en: 'Full haircut with beard grooming.', zh: '完整理发加胡须护理。' },
    price: 600, duration: 60,
  },
  {
    id: 'kids',
    name: { th: 'ตัดผมเด็ก (ต่ำกว่า 12 ปี)', en: 'Kids Cut (under 12)', zh: '儿童理发（12岁以下）' },
    desc: { th: 'ตัดอย่างใจเย็นและเป็นมิตรกับเด็ก ๆ', en: 'Patient, friendly cuts for little ones.', zh: '耐心友善地为小朋友理发。' },
    price: 250, duration: 25,
  },
];

export interface Barber {
  id: string;
  name: string;
  role: LText;
  bio: LText;
  years: number; // years of experience (0 = n/a, e.g. "any barber")
  specialty: LText;
}

export const BARBERS: Barber[] = [
  {
    id: 'any',
    name: 'Any Barber',
    role: { th: 'ช่างคนแรกที่ว่าง', en: 'First available', zh: '最先有空的理发师' },
    bio: {
      th: 'เราจะจัดช่างที่ว่างคนถัดไปให้คุณ',
      en: "We'll match you with the next open chair.",
      zh: '我们会为您安排最先有空的理发师。',
    },
    years: 0,
    specialty: { th: '', en: '', zh: '' },
  },
  {
    id: 'james',
    name: 'James Reed',
    role: { th: 'มาสเตอร์บาร์เบอร์', en: 'Master Barber', zh: '大师级理发师' },
    bio: {
      th: 'เริ่มจับกรรไกรตั้งแต่ปี 2011 ผ่านเวทีประกวดบาร์เบอร์ระดับเอเชีย เชี่ยวชาญทรงคลาสสิกและสกินเฟดทุกระดับ',
      en: 'Behind the chair since 2011 and a finalist in Asian barbering competitions. A perfectionist in classic cuts and every level of skin fade.',
      zh: '自 2011 年从业，曾入围亚洲理发大赛决赛。精通经典发型与各种层次的光头渐变。',
    },
    years: 15,
    specialty: { th: 'สกินเฟด · ทรงคลาสสิก', en: 'Skin fades · Classic cuts', zh: '光头渐变 · 经典发型' },
  },
  {
    id: 'malee',
    name: 'Malee S.',
    role: { th: 'ช่างอาวุโส', en: 'Senior Barber', zh: '资深理发师' },
    bio: {
      th: 'ผู้เชี่ยวชาญงานกรรไกรและการออกแบบทรงตามรูปหน้า อดีตช่างประจำซาลอนชั้นนำในสยาม ลูกค้าประจำติดใจความละเอียด',
      en: 'A scissor-work specialist who designs cuts around your face shape. Formerly at a leading Siam salon — regulars come back for the detail.',
      zh: '剪刀技术专家，善于根据脸型设计发型。曾任职于暹罗顶级沙龙，细致入微深受常客喜爱。',
    },
    years: 10,
    specialty: { th: 'งานกรรไกร · ออกแบบทรง', en: 'Scissor work · Style design', zh: '剪刀技术 · 造型设计' },
  },
  {
    id: 'arun',
    name: 'Arun K.',
    role: { th: 'ช่างตัดผม', en: 'Barber', zh: '理发师' },
    bio: {
      th: 'คนรุ่นใหม่ไฟแรง กันขอบคมเป๊ะและแต่งเคราอย่างมีศิลปะ ตามเทรนด์ทรงผมล่าสุดอยู่เสมอ',
      en: 'Young and sharp — crisp line-ups and artistic beard work, always on top of the latest style trends.',
      zh: '年轻有活力 — 利落的修边与艺术感的胡须造型，紧跟最新潮流。',
    },
    years: 6,
    specialty: { th: 'กันขอบ · แต่งเครา', en: 'Line-ups · Beard artistry', zh: '修边 · 胡须造型' },
  },
];

export const TIME_SLOTS = [
  '10:00', '10:45', '11:30', '12:15', '13:00',
  '13:45', '14:30', '15:15', '16:00', '16:45',
  '17:30', '18:15', '19:00',
];

export const money = (n: number) => '฿' + n.toLocaleString('en-US');

export const getService = (id: string) => SERVICES.find((s) => s.id === id);
export const getBarber = (id: string) => BARBERS.find((b) => b.id === id);

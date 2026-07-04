/* ============================================================
   Translations — TH (default) / EN / ZH
   ============================================================ */

export type Lang = 'th' | 'en' | 'zh';
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'th', label: 'ไทย' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
];
export const DEFAULT_LANG: Lang = 'th';

export interface Dict {
  nav: { home: string; about: string; services: string; gallery: string; contact: string; book: string };
  hero: { eyebrow: string; title: string; lead: string; book: string; viewServices: string };
  highlights: { h1: string; p1: string; h2: string; p2: string; h3: string; p3: string };
  home: {
    whatWeDo: string; popularServices: string; popularLead: string; fullMenu: string;
    theTeam: string; meetBarbers: string; teamLead: string;
    ctaTitle: string; ctaLead: string; ctaBtn: string;
  };
  about: {
    eyebrow: string; title: string; lead: string;
    whoWeAre: string; craftTitle: string; craft1: string; craft2: string; bookVisit: string;
    years: string; yearsP: string; barbers: string; barbersP: string; rating: string; ratingP: string;
    hoursTitle: string; findUs: string; address: string; phone: string; email: string;
    experience: string; yearsUnit: string; specialty: string;
  };
  services: { eyebrow: string; title: string; lead: string; bookService: string; min: string };
  gallery: { eyebrow: string; title: string; lead: string };
  contact: {
    eyebrow: string; title: string; lead: string; visitTitle: string;
    address: string; phone: string; email: string; hours: string; seeFullHours: string;
    formTitle: string; name: string; emailLabel: string; message: string; send: string; sent: string;
  };
  booking: {
    eyebrow: string; title: string; lead: string;
    step1: string; chooseService: string; selectService: string;
    step2: string; chooseBarber: string;
    step3: string; date: string; availableTimes: string;
    step4: string; fullName: string; phone: string; emailOpt: string;
    summary: string; service: string; barber: string; time: string; total: string;
    confirm: string; booking: string; payInShop: string;
    needService: string; needTime: string; needContact: string; networkError: string;
    confirmedTitle: string; refIs: string; withB: string; on: string; at: string;
    pendingNote: string; bookedAt: string; backHome: string; bookAnother: string;
    smsNote: string;
  };
  footer: { blurb: string; explore: string; visit: string; rights: string };
}

export const dict: Record<Lang, Dict> = {
  /* ---------------- THAI (default) ---------------- */
  th: {
    nav: { home: 'หน้าแรก', about: 'เกี่ยวกับเรา', services: 'บริการ', gallery: 'แกลเลอรี', contact: 'ติดต่อ', book: 'จองคิว' },
    hero: {
      eyebrow: 'ก่อตั้งปี 2012 · กรุงเทพฯ',
      title: 'ทรงเป๊ะ\nมั่นใจกว่าเดิม',
      lead: 'ประสบการณ์ร้านตัดผมแบบดั้งเดิม ช่างฝีมือระดับมาสเตอร์ โกนหนวดผ้าร้อน และเฟดคมกริบ — จองคิวได้ในไม่กี่วินาที',
      book: 'จองคิวเลย', viewServices: 'ดูบริการ',
    },
    highlights: {
      h1: 'ช่างระดับมาสเตอร์', p1: 'ช่างผมประสบการณ์สูง ตั้งแต่ทรงคลาสสิกจนถึงเฟดสมัยใหม่',
      h2: 'โกนหนวดผ้าร้อน', p2: 'โกนด้วยมีดโกนตรงแบบดั้งเดิม ปิดท้ายด้วยผ้าร้อนและผลิตภัณฑ์พรีเมียม',
      h3: 'จองคิวง่าย', p3: 'เลือกช่าง วันที่ และเวลาออนไลน์ ไม่ต้องรอ ไม่ต้องโทร',
    },
    home: {
      whatWeDo: 'บริการของเรา', popularServices: 'บริการยอดนิยม',
      popularLead: 'ราคายุติธรรม ไม่มีบวกเพิ่ม ดูเมนูทั้งหมดได้ที่หน้าบริการ',
      fullMenu: 'ดูเมนูทั้งหมด →',
      theTeam: 'ทีมของเรา', meetBarbers: 'พบกับช่างของเรา',
      teamLead: 'ทีมช่างที่ใส่ใจทุกทรง ทุกรายละเอียด',
      ctaTitle: 'พร้อมเปลี่ยนลุคหรือยัง?', ctaLead: 'จองคิวของคุณวันนี้ ใช้เวลาไม่ถึงนาที', ctaBtn: 'จองคิวเลย',
    },
    about: {
      eyebrow: 'เรื่องราวของเรา', title: 'เกี่ยวกับ guybarber', lead: 'มากกว่าการตัดผม — ร้านคู่กรุงเทพฯ ตั้งแต่ปี 2012',
      whoWeAre: 'เราคือใคร', craftTitle: 'ฝีมือ ประเพณี และเก้าอี้ตัวโปรด',
      craft1: 'guybarber เริ่มจากเก้าอี้ตัวเดียวบนถนนสุขุมวิท จนกลายเป็นร้านประจำของคนในย่าน เราผสมผสานการตัดผมแบบดั้งเดิม — มีดโกนตรง ผ้าร้อน คำแนะนำตรงไปตรงมา — เข้ากับทรงผมสมัยใหม่ที่ลูกค้าต้องการ',
      craft2: 'ทุกครั้งที่มาเราไม่เร่งรีบ เราปรึกษา เราตัด และเรามั่นใจว่าคุณจะออกจากร้านด้วยลุคที่ต้องการ (หรือดีกว่านั้น)',
      bookVisit: 'จองคิวของคุณ',
      years: '12+ ปี', yearsP: 'บริการชาวกรุงเทพฯ ด้วยคุณภาพสม่ำเสมอ',
      barbers: 'ช่าง 3 คน', barbersP: 'ทีมช่างเฉพาะทาง แต่ละคนมีความถนัดของตัวเอง',
      rating: 'คะแนน 4.9', ratingP: 'ทั้งลูกค้าประจำและลูกค้าใหม่ต่างไว้วางใจ',
      hoursTitle: 'เวลาทำการ', findUs: 'ที่อยู่ร้าน', address: 'ที่อยู่', phone: 'โทรศัพท์', email: 'อีเมล',
      experience: 'ประสบการณ์', yearsUnit: 'ปี', specialty: 'ความถนัด',
    },
    services: {
      eyebrow: 'เมนูและราคา', title: 'บริการของเรา', lead: 'ราคาชัดเจน จองออนไลน์ได้ในไม่ถึงนาที',
      bookService: 'จองบริการ', min: 'นาที',
    },
    gallery: { eyebrow: 'ผลงานของเรา', title: 'แกลเลอรี', lead: 'บรรยากาศในร้านและทรงผมที่เราภูมิใจ' },
    contact: {
      eyebrow: 'ติดต่อเรา', title: 'ติดต่อเรา', lead: 'มีคำถาม จองเป็นกลุ่ม หรืออยากทักทาย?',
      visitTitle: 'มาที่ร้าน', address: 'ที่อยู่', phone: 'โทรศัพท์', email: 'อีเมล', hours: 'เวลาทำการ',
      seeFullHours: 'ดูเวลาทำการทั้งหมด',
      formTitle: 'ส่งข้อความ', name: 'ชื่อ', emailLabel: 'อีเมล', message: 'ข้อความ', send: 'ส่งข้อความ',
      sent: 'ขอบคุณครับ! เราได้รับข้อความแล้ว จะติดต่อกลับโดยเร็วที่สุด',
    },
    booking: {
      eyebrow: 'จองเก้าอี้ของคุณ', title: 'จองคิว', lead: 'เลือกบริการ ช่าง และเวลาที่สะดวก',
      step1: 'ขั้นตอนที่ 1 · บริการ', chooseService: 'เลือกบริการ', selectService: 'เลือกบริการ…',
      step2: 'ขั้นตอนที่ 2 · ช่าง', chooseBarber: 'เลือกช่างของคุณ',
      step3: 'ขั้นตอนที่ 3 · วันและเวลา', date: 'วันที่', availableTimes: 'เวลาที่ว่าง',
      step4: 'ขั้นตอนที่ 4 · ข้อมูลของคุณ', fullName: 'ชื่อ-นามสกุล', phone: 'เบอร์โทรศัพท์', emailOpt: 'อีเมล (ไม่บังคับ)',
      summary: 'สรุปการจอง', service: 'บริการ', barber: 'ช่าง', time: 'เวลา', total: 'รวม',
      confirm: 'ยืนยันการจอง', booking: 'กำลังจอง…', payInShop: 'ไม่ต้องจ่ายตอนนี้ ชำระที่ร้าน',
      needService: 'กรุณาเลือกบริการ', needTime: 'กรุณาเลือกเวลา', needContact: 'กรุณากรอกชื่อและเบอร์โทรศัพท์',
      networkError: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง',
      confirmedTitle: 'จองสำเร็จ!', refIs: 'หมายเลขอ้างอิงของคุณคือ', withB: 'กับ', on: 'วันที่', at: 'เวลา',
      pendingNote: 'สถานะ: รอยืนยัน — เราจะยืนยันให้เร็วที่สุด แล้วพบกันครับ!',
      bookedAt: 'จองเมื่อ', backHome: 'กลับหน้าแรก', bookAnother: 'จองเพิ่ม',
      smsNote: 'เราจะส่ง SMS ยืนยันและแจ้งเตือนในวันนัดไปที่เบอร์ของคุณ',
    },
    footer: {
      blurb: 'ทรงคลาสสิกและสไตล์สมัยใหม่ ใจกลางกรุงเทพฯ วอล์กอินได้ แนะนำให้จองล่วงหน้า',
      explore: 'เมนู', visit: 'ที่อยู่', rights: 'สงวนลิขสิทธิ์',
    },
  },

  /* ---------------- ENGLISH ---------------- */
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', gallery: 'Gallery', contact: 'Contact', book: 'Book Now' },
    hero: {
      eyebrow: 'Est. 2012 · Bangkok',
      title: 'Sharp cuts.\nSharper confidence.',
      lead: 'A traditional barbershop experience with master barbers, hot-towel shaves, and precision fades — booked in seconds.',
      book: 'Book an Appointment', viewServices: 'View Services',
    },
    highlights: {
      h1: 'Master Barbers', p1: 'Skilled hands with years behind the chair, from classic scissor cuts to modern fades.',
      h2: 'Hot Towel Shaves', p2: 'Traditional straight-razor shaves finished with a warm towel and premium products.',
      h3: 'Easy Booking', p3: 'Pick your barber, date, and time online. No waiting, no phone tag.',
    },
    home: {
      whatWeDo: 'What we do', popularServices: 'Popular Services',
      popularLead: 'Fair prices, no surprises. Full menu on the services page.',
      fullMenu: 'See full menu →',
      theTeam: 'The team', meetBarbers: 'Meet Your Barbers',
      teamLead: 'A small, dedicated crew that takes pride in every cut.',
      ctaTitle: 'Ready for a fresh cut?', ctaLead: 'Book your chair today — it only takes a minute.', ctaBtn: 'Book Now',
    },
    about: {
      eyebrow: 'Our story', title: 'About guybarber', lead: 'More than a haircut — a Bangkok institution since 2012.',
      whoWeAre: 'Who we are', craftTitle: 'Craft, tradition, and a great chair.',
      craft1: 'guybarber started as a single chair on Sukhumvit and grew into a neighbourhood favourite. We blend old-school barbering — straight razors, hot towels, honest advice — with the sharp, modern styles our clients ask for.',
      craft2: 'Every visit is unhurried. We consult, we cut, and we make sure you leave looking exactly how you wanted (or better).',
      bookVisit: 'Book your visit',
      years: '12+ Years', yearsP: 'Serving Bangkok with consistent, quality cuts.',
      barbers: '3 Barbers', barbersP: 'A dedicated crew, each with their own specialty.',
      rating: '4.9 Rating', ratingP: 'Loved by regulars and newcomers alike.',
      hoursTitle: 'Opening Hours', findUs: 'Find Us', address: 'Address', phone: 'Phone', email: 'Email',
      experience: 'Experience', yearsUnit: 'years', specialty: 'Specialty',
    },
    services: {
      eyebrow: 'Menu & pricing', title: 'Our Services', lead: 'Transparent pricing. Book any service online in under a minute.',
      bookService: 'Book a Service', min: 'min',
    },
    gallery: { eyebrow: 'Our work', title: 'Gallery', lead: 'A look inside the shop and some of our favourite cuts.' },
    contact: {
      eyebrow: 'Get in touch', title: 'Contact Us', lead: 'Questions, big group bookings, or just want to say hi?',
      visitTitle: 'Visit the shop', address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours',
      seeFullHours: 'See full hours',
      formTitle: 'Send a message', name: 'Name', emailLabel: 'Email', message: 'Message', send: 'Send Message',
      sent: "Thanks! Your message has been noted. We'll get back to you soon.",
    },
    booking: {
      eyebrow: 'Reserve your chair', title: 'Book an Appointment', lead: 'Choose a service, your barber, and a time that works for you.',
      step1: 'Step 1 · Service', chooseService: 'Choose a service', selectService: 'Select a service…',
      step2: 'Step 2 · Barber', chooseBarber: 'Choose your barber',
      step3: 'Step 3 · Date & Time', date: 'Date', availableTimes: 'Available times',
      step4: 'Step 4 · Your Details', fullName: 'Full name', phone: 'Phone', emailOpt: 'Email (optional)',
      summary: 'Booking Summary', service: 'Service', barber: 'Barber', time: 'Time', total: 'Total',
      confirm: 'Confirm Booking', booking: 'Booking…', payInShop: 'No payment required now. Pay in shop.',
      needService: 'Please choose a service.', needTime: 'Please pick a time slot.', needContact: 'Please enter your name and phone number.',
      networkError: 'Something went wrong. Please try again.',
      confirmedTitle: 'Booking Confirmed!', refIs: 'Your reference number is', withB: 'with', on: 'on', at: 'at',
      pendingNote: "Status: pending — we'll confirm shortly. See you soon!",
      bookedAt: 'Booked at', backHome: 'Back to Home', bookAnother: 'Book Another',
      smsNote: "We'll send an SMS confirmation and a reminder on the day of your appointment.",
    },
    footer: {
      blurb: 'Classic cuts and modern style in the heart of Bangkok. Walk-ins welcome, bookings preferred.',
      explore: 'Explore', visit: 'Visit', rights: 'All rights reserved.',
    },
  },

  /* ---------------- CHINESE (Simplified) ---------------- */
  zh: {
    nav: { home: '首页', about: '关于我们', services: '服务项目', gallery: '作品集', contact: '联系我们', book: '立即预约' },
    hero: {
      eyebrow: '始于 2012 · 曼谷',
      title: '利落发型\n加倍自信',
      lead: '传统理发店体验：大师级理发师、热毛巾剃须、精准渐变 — 几秒钟即可完成预约。',
      book: '预约理发', viewServices: '查看服务',
    },
    highlights: {
      h1: '大师级理发师', p1: '经验丰富的理发师，从经典剪裁到现代渐变都得心应手。',
      h2: '热毛巾剃须', p2: '传统直剃刀剃须，配以热毛巾和高级护理产品。',
      h3: '轻松预约', p3: '在线选择理发师、日期和时间。无需等待，无需电话。',
    },
    home: {
      whatWeDo: '我们的服务', popularServices: '热门服务',
      popularLead: '价格公道，绝无意外。完整菜单请见服务页面。',
      fullMenu: '查看完整菜单 →',
      theTeam: '我们的团队', meetBarbers: '认识我们的理发师',
      teamLead: '一支用心对待每一次剪裁的专业团队。',
      ctaTitle: '准备好焕然一新了吗？', ctaLead: '今天就预约 — 只需一分钟。', ctaBtn: '立即预约',
    },
    about: {
      eyebrow: '我们的故事', title: '关于 guybarber', lead: '不只是理发 — 自 2012 年起的曼谷老店。',
      whoWeAre: '我们是谁', craftTitle: '手艺、传统与舒适的座椅。',
      craft1: 'guybarber 从素坤逸路的一把椅子起步，成长为社区最受欢迎的理发店。我们将老派理发 — 直剃刀、热毛巾、真诚建议 — 与客户想要的现代造型完美融合。',
      craft2: '每次光临都从容不迫。我们先沟通、再修剪，确保您满意而归。',
      bookVisit: '预约到店',
      years: '12+ 年', yearsP: '始终如一地为曼谷提供高品质理发服务。',
      barbers: '3 位理发师', barbersP: '专业团队，各有专长。',
      rating: '4.9 评分', ratingP: '深受老顾客和新朋友的喜爱。',
      hoursTitle: '营业时间', findUs: '找到我们', address: '地址', phone: '电话', email: '邮箱',
      experience: '从业经验', yearsUnit: '年', specialty: '专长',
    },
    services: {
      eyebrow: '菜单与价格', title: '服务项目', lead: '价格透明，一分钟内即可在线预约任何服务。',
      bookService: '预约服务', min: '分钟',
    },
    gallery: { eyebrow: '我们的作品', title: '作品集', lead: '店内环境与我们引以为傲的发型作品。' },
    contact: {
      eyebrow: '联系我们', title: '联系我们', lead: '有问题、团体预约，或只是想打个招呼？',
      visitTitle: '到店拜访', address: '地址', phone: '电话', email: '邮箱', hours: '营业时间',
      seeFullHours: '查看完整营业时间',
      formTitle: '发送留言', name: '姓名', emailLabel: '邮箱', message: '留言内容', send: '发送留言',
      sent: '谢谢！我们已收到您的留言，会尽快回复。',
    },
    booking: {
      eyebrow: '预约您的座位', title: '预约理发', lead: '选择服务、理发师和适合您的时间。',
      step1: '第 1 步 · 服务', chooseService: '选择服务', selectService: '请选择服务…',
      step2: '第 2 步 · 理发师', chooseBarber: '选择您的理发师',
      step3: '第 3 步 · 日期与时间', date: '日期', availableTimes: '可选时间',
      step4: '第 4 步 · 您的信息', fullName: '姓名', phone: '电话', emailOpt: '邮箱（选填）',
      summary: '预约摘要', service: '服务', barber: '理发师', time: '时间', total: '合计',
      confirm: '确认预约', booking: '预约中…', payInShop: '现在无需付款，到店支付。',
      needService: '请选择服务。', needTime: '请选择时间段。', needContact: '请填写姓名和电话号码。',
      networkError: '出错了，请重试。',
      confirmedTitle: '预约成功！', refIs: '您的参考编号是', withB: '理发师', on: '日期', at: '时间',
      pendingNote: '状态：待确认 — 我们会尽快确认。到时见！',
      bookedAt: '预约提交时间', backHome: '返回首页', bookAnother: '再约一次',
      smsNote: '我们将发送短信确认，并在预约当天提醒您。',
    },
    footer: {
      blurb: '曼谷市中心的经典剪裁与现代风格。欢迎直接到店，建议提前预约。',
      explore: '导航', visit: '到访', rights: '版权所有。',
    },
  },
};

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SHOP } from '@/lib/data';
import { useI18n } from '../components/LanguageProvider';
import { IconMapPin, IconPhone, IconMail, IconClock } from '../components/Icons';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { lang, t } = useI18n();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1>{t.contact.title}</h1>
          <p>{t.contact.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2">
          <div>
            <h2 className="section-title">{t.contact.visitTitle}</h2>
            <div className="info-row"><span className="icon-gold"><IconMapPin /></span><div><h4>{t.contact.address}</h4><p>{SHOP.address[lang]}</p></div></div>
            <div className="info-row"><span className="icon-gold"><IconPhone /></span><div><h4>{t.contact.phone}</h4><p>{SHOP.phone}</p></div></div>
            <div className="info-row"><span className="icon-gold"><IconMail /></span><div><h4>{t.contact.email}</h4><p>{SHOP.email}</p></div></div>
            <div className="info-row"><span className="icon-gold"><IconClock /></span><div><h4>{t.contact.hours}</h4><p><Link href="/about" className="gold">{t.contact.seeFullHours}</Link></p></div></div>

            <div style={{ marginTop: 20, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--line)' }}>
              <iframe
                title="map"
                width="100%"
                height={240}
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Sukhumvit+Road+Bangkok&output=embed"
              />
            </div>
          </div>

          <div>
            <h2 className="section-title">{t.contact.formTitle}</h2>
            <form
              className="form-grid"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div className="field"><label>{t.contact.name}</label><input type="text" required /></div>
              <div className="field"><label>{t.contact.emailLabel}</label><input type="email" required /></div>
              <div className="field"><label>{t.contact.message}</label><textarea rows={5} required /></div>
              <button type="submit" className="btn btn-primary btn-block">{t.contact.send}</button>
              {sent && <div className="notice notice-ok">{t.contact.sent}</div>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

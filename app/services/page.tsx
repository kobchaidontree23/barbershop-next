'use client';

import Link from 'next/link';
import { SERVICES, money } from '@/lib/data';
import { useI18n } from '../components/LanguageProvider';

export default function Services() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h1>{t.services.title}</h1>
          <p>{t.services.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {SERVICES.map((s) => (
            <div className="service" key={s.id}>
              <div>
                <div className="service-name">{s.name[lang]}</div>
                <div className="service-desc">{s.desc[lang]} · {s.duration} {t.services.min}</div>
              </div>
              <div className="service-dots" />
              <div className="service-price">{money(s.price)}</div>
            </div>
          ))}
          <div className="text-center mt-2">
            <Link href="/booking" className="btn btn-primary">{t.services.bookService}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

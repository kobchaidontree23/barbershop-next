'use client';

import Link from 'next/link';
import { SERVICES, BARBERS, money } from '@/lib/data';
import { useI18n } from './components/LanguageProvider';
import { IconScissors, IconRazor, IconCalendar } from './components/Icons';

const initials = (name: string) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export default function Home() {
  const { lang, t } = useI18n();
  const [titleA, titleB] = t.hero.title.split('\n');

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>{titleA}<br />{titleB}</h1>
          <p>{t.hero.lead}</p>
          <div className="hero-actions">
            <Link href="/booking" className="btn btn-primary">{t.hero.book}</Link>
            <Link href="/services" className="btn btn-ghost">{t.hero.viewServices}</Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <div className="card">
              <div className="icon-gold"><IconScissors /></div>
              <h3>{t.highlights.h1}</h3><p>{t.highlights.p1}</p>
            </div>
            <div className="card">
              <div className="icon-gold"><IconRazor /></div>
              <h3>{t.highlights.h2}</h3><p>{t.highlights.p2}</p>
            </div>
            <div className="card">
              <div className="icon-gold"><IconCalendar /></div>
              <h3>{t.highlights.h3}</h3><p>{t.highlights.p3}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">{t.home.whatWeDo}</p>
          <h2 className="section-title">{t.home.popularServices}</h2>
          <p className="section-lead">{t.home.popularLead}</p>
          <div className="grid grid-2">
            {SERVICES.slice(0, 4).map((s) => (
              <div className="card" key={s.id}>
                <div className="service" style={{ border: 0, padding: 0 }}>
                  <div>
                    <div className="service-name">{s.name[lang]}</div>
                    <div className="service-desc">{s.desc[lang]}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="service-price">{money(s.price)}</div>
                    <div className="service-dur">{s.duration} {t.services.min}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2"><Link href="/services" className="btn btn-ghost">{t.home.fullMenu}</Link></div>
        </div>
      </section>

      {/* Barbers */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">{t.home.theTeam}</p>
          <h2 className="section-title">{t.home.meetBarbers}</h2>
          <p className="section-lead">{t.home.teamLead}</p>
          <div className="grid grid-3">
            {BARBERS.filter((b) => b.id !== 'any').map((b) => (
              <div className="barber" key={b.id}>
                <div className="avatar">{initials(b.name)}</div>
                <h3>{b.name}</h3>
                <div className="role">{b.role[lang]}</div>
                <p>{b.bio[lang]}</p>
                <div className="barber-meta">
                  {t.about.experience} <strong>{b.years} {t.about.yearsUnit}</strong> · {b.specialty[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-alt text-center">
        <div className="container">
          <h2 className="section-title">{t.home.ctaTitle}</h2>
          <p className="section-lead" style={{ margin: '0 auto 28px' }}>{t.home.ctaLead}</p>
          <Link href="/booking" className="btn btn-primary">{t.home.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}

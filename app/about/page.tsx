'use client';

import Link from 'next/link';
import { SHOP, BARBERS } from '@/lib/data';
import { useI18n } from '../components/LanguageProvider';
import { IconAward, IconChair, IconStar, IconMapPin, IconPhone, IconMail } from '../components/Icons';

const initials = (name: string) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export default function About() {
  const { lang, t } = useI18n();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h1>{t.about.title}</h1>
          <p>{t.about.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow">{t.about.whoWeAre}</p>
            <h2 className="section-title">{t.about.craftTitle}</h2>
            <p className="muted mt-0">{t.about.craft1}</p>
            <p className="muted mt-2">{t.about.craft2}</p>
            <Link href="/booking" className="btn btn-primary mt-2">{t.about.bookVisit}</Link>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80"
              alt="Barbershop interior"
              style={{ borderRadius: 14, border: '1px solid var(--line)' }}
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid grid-3">
            <div className="card">
              <div className="icon-gold"><IconAward /></div>
              <h3>{t.about.years}</h3><p>{t.about.yearsP}</p>
            </div>
            <div className="card">
              <div className="icon-gold"><IconChair /></div>
              <h3>{t.about.barbers}</h3><p>{t.about.barbersP}</p>
            </div>
            <div className="card">
              <div className="icon-gold"><IconStar /></div>
              <h3>{t.about.rating}</h3><p>{t.about.ratingP}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team with full details */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">{t.home.theTeam}</p>
          <h2 className="section-title">{t.home.meetBarbers}</h2>
          <div className="grid grid-3">
            {BARBERS.filter((b) => b.id !== 'any').map((b) => (
              <div className="card barber" key={b.id}>
                <div className="avatar">{initials(b.name)}</div>
                <h3>{b.name}</h3>
                <div className="role">{b.role[lang]}</div>
                <p>{b.bio[lang]}</p>
                <div className="barber-meta" style={{ marginTop: 14, borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                  <div>{t.about.experience}: <strong>{b.years} {t.about.yearsUnit}</strong></div>
                  <div style={{ marginTop: 4 }}>{t.about.specialty}: <strong>{b.specialty[lang]}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid grid-2">
          <div>
            <h2 className="section-title">{t.about.hoursTitle}</h2>
            {SHOP.hours.map((h, i) => (
              <div className="hours-row" key={i}>
                <span>{h.day[lang]}</span>
                <span>{typeof h.time === 'string' ? h.time : h.time[lang]}</span>
              </div>
            ))}
          </div>
          <div>
            <h2 className="section-title">{t.about.findUs}</h2>
            <div className="info-row"><span className="icon-gold"><IconMapPin /></span><div><h4>{t.about.address}</h4><p>{SHOP.address[lang]}</p></div></div>
            <div className="info-row"><span className="icon-gold"><IconPhone /></span><div><h4>{t.about.phone}</h4><p>{SHOP.phone}</p></div></div>
            <div className="info-row"><span className="icon-gold"><IconMail /></span><div><h4>{t.about.email}</h4><p>{SHOP.email}</p></div></div>
          </div>
        </div>
      </section>
    </>
  );
}

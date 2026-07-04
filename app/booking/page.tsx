'use client';

import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { SERVICES, BARBERS, TIME_SLOTS, money, getService, getBarber } from '@/lib/data';
import { useI18n } from '../components/LanguageProvider';
import { IconCheck } from '../components/Icons';
import type { Booking } from '@/lib/types';

const today = () => new Date().toISOString().split('T')[0];

export default function BookingPage() {
  const { lang, t } = useI18n();

  const [serviceId, setServiceId] = useState('');
  const [barberId, setBarberId] = useState('any');
  const [date, setDate] = useState(today());
  const [time, setTime] = useState('');
  const [taken, setTaken] = useState<string[]>([]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [notice, setNotice] = useState<{ msg: string; type: string } | null>(null);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadAvailability = useCallback(async () => {
    try {
      const res = await fetch(`/api/availability?date=${date}&barber=${barberId}`);
      const data = await res.json();
      setTaken(data.taken || []);
    } catch {
      setTaken([]);
    }
  }, [date, barberId]);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  useEffect(() => {
    if (time && taken.includes(time)) setTime('');
  }, [taken, time]);

  const service = getService(serviceId);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);

    if (!serviceId) return setNotice({ msg: t.booking.needService, type: 'info' });
    if (!time) return setNotice({ msg: t.booking.needTime, type: 'info' });
    if (!name.trim() || !phone.trim()) return setNotice({ msg: t.booking.needContact, type: 'info' });

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, serviceId, barberId, date, time }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ msg: data.error || t.booking.networkError, type: 'err' });
        loadAvailability();
      } else {
        setConfirmed(data as Booking);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setNotice({ msg: t.booking.networkError, type: 'err' });
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const svc = getService(confirmed.serviceId);
    const bookedAt = new Date(confirmed.createdAt).toLocaleString(
      lang === 'th' ? 'th-TH' : lang === 'zh' ? 'zh-CN' : 'en-GB',
      { dateStyle: 'medium', timeStyle: 'short' }
    );
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">{t.booking.eyebrow}</p>
            <h1>{t.booking.title}</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="card text-center" style={{ maxWidth: 560, margin: '0 auto' }}>
              <div className="icon-gold" style={{ justifyContent: 'center', width: '100%' }}><IconCheck /></div>
              <h2 className="section-title" style={{ marginBottom: 8 }}>{t.booking.confirmedTitle}</h2>
              <p className="muted">{t.booking.refIs} <strong className="gold">{confirmed.id}</strong></p>
              <p className="muted mt-2">
                {svc ? svc.name[lang] : confirmed.serviceName} {t.booking.withB} {confirmed.barberName} · {confirmed.date} · {confirmed.time}
              </p>
              <p className="muted" style={{ fontSize: '.85rem', marginTop: 6 }}>
                {t.booking.bookedAt}: {bookedAt}
              </p>
              <p className="muted mt-2" style={{ fontSize: '.85rem' }}>{t.booking.pendingNote}</p>
              <p className="muted" style={{ fontSize: '.85rem' }}>{t.booking.smsNote}</p>
              <div className="mt-2" style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <Link href="/" className="btn btn-ghost">{t.booking.backHome}</Link>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setConfirmed(null);
                    setServiceId(''); setTime(''); setName(''); setPhone(''); setEmail('');
                  }}
                >
                  {t.booking.bookAnother}
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.booking.eyebrow}</p>
          <h1>{t.booking.title}</h1>
          <p>{t.booking.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form
            className="grid booking-layout"
            style={{ gridTemplateColumns: '1.6fr 1fr', gap: 40, alignItems: 'start' }}
            onSubmit={submit}
          >
            {/* Left: choices */}
            <div className="form-grid">
              <div>
                <div className="step-label">{t.booking.step1}</div>
                <div className="field">
                  <label>{t.booking.chooseService}</label>
                  <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                    <option value="">{t.booking.selectService}</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name[lang]} — {money(s.price)} ({s.duration} {t.services.min})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="step-label">{t.booking.step2}</div>
                <div className="field">
                  <label>{t.booking.chooseBarber}</label>
                  <select value={barberId} onChange={(e) => setBarberId(e.target.value)}>
                    {BARBERS.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.id === 'any' ? b.role[lang] : `${b.name} · ${b.role[lang]}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="step-label">{t.booking.step3}</div>
                <div className="field" style={{ marginBottom: 16 }}>
                  <label>{t.booking.date}</label>
                  <input
                    type="date"
                    value={date}
                    min={today()}
                    onChange={(e) => { setDate(e.target.value); setTime(''); }}
                  />
                </div>
                <label style={{ fontSize: '.85rem', color: 'var(--muted)', display: 'block', marginBottom: 10 }}>
                  {t.booking.availableTimes}
                </label>
                <div className="slots">
                  {TIME_SLOTS.map((ts) => {
                    const isTaken = taken.includes(ts);
                    return (
                      <div
                        key={ts}
                        className={`slot${isTaken ? ' taken' : ''}${time === ts ? ' selected' : ''}`}
                        onClick={() => !isTaken && setTime(ts)}
                      >
                        {ts}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="step-label">{t.booking.step4}</div>
                <div className="form-grid">
                  <div className="field"><label>{t.booking.fullName}</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} /></div>
                  <div className="field"><label>{t.booking.phone}</label><input type="tel" placeholder="08x-xxx-xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
                  <div className="field"><label>{t.booking.emailOpt}</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                </div>
              </div>
            </div>

            {/* Right: summary */}
            <div className="card summary">
              <h3 style={{ marginBottom: 16 }}>{t.booking.summary}</h3>
              <div className="summary-row"><span>{t.booking.service}</span><span>{service ? service.name[lang] : '—'}</span></div>
              <div className="summary-row"><span>{t.booking.barber}</span><span>{getBarber(barberId)?.name || '—'}</span></div>
              <div className="summary-row"><span>{t.booking.date}</span><span>{date || '—'}</span></div>
              <div className="summary-row"><span>{t.booking.time}</span><span>{time || '—'}</span></div>
              <div className="summary-row summary-total"><span style={{ color: 'var(--muted)' }}>{t.booking.total}</span><span>{service ? money(service.price) : '฿0'}</span></div>
              <button type="submit" className="btn btn-primary btn-block mt-2" disabled={submitting}>
                {submitting ? t.booking.booking : t.booking.confirm}
              </button>
              {notice && <div className={`notice notice-${notice.type}`}>{notice.msg}</div>}
              <p className="muted mt-2" style={{ fontSize: '.8rem', textAlign: 'center' }}>{t.booking.payInShop}</p>
              <p className="muted" style={{ fontSize: '.8rem', textAlign: 'center' }}>{t.booking.smsNote}</p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

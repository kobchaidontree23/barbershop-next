'use client';

import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { SERVICES, BARBERS, TIME_SLOTS, money, getService, getBarber } from '@/lib/data';
import type { Booking } from '@/lib/types';

const today = () => new Date().toISOString().split('T')[0];

export default function BookingPage() {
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

  // Deselect a time that has become unavailable
  useEffect(() => {
    if (time && taken.includes(time)) setTime('');
  }, [taken, time]);

  const service = getService(serviceId);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);

    if (!serviceId) return setNotice({ msg: 'Please choose a service.', type: 'info' });
    if (!time) return setNotice({ msg: 'Please pick a time slot.', type: 'info' });
    if (!name.trim() || !phone.trim()) return setNotice({ msg: 'Please enter your name and phone number.', type: 'info' });

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, serviceId, barberId, date, time }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ msg: data.error || 'Something went wrong.', type: 'err' });
        loadAvailability();
      } else {
        setConfirmed(data as Booking);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      setNotice({ msg: 'Network error. Please try again.', type: 'err' });
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    const svc = getService(confirmed.serviceId);
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">Reserve your chair</p>
            <h1>Book an Appointment</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="card text-center" style={{ maxWidth: 560, margin: '0 auto' }}>
              <div className="icon" style={{ fontSize: '2.6rem' }}>✅</div>
              <h2 className="section-title" style={{ marginBottom: 8 }}>Booking Confirmed!</h2>
              <p className="muted">Your reference number is <strong className="gold">{confirmed.id}</strong></p>
              <p className="muted mt-2">
                {svc?.name} with {confirmed.barberName} on {confirmed.date} at {confirmed.time}.
              </p>
              <p className="muted mt-2" style={{ fontSize: '.85rem' }}>Status: pending — we&apos;ll confirm shortly. See you soon!</p>
              <div className="mt-2" style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <Link href="/" className="btn btn-ghost">Back to Home</Link>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setConfirmed(null);
                    setServiceId(''); setTime(''); setName(''); setPhone(''); setEmail('');
                  }}
                >
                  Book Another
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
          <p className="eyebrow">Reserve your chair</p>
          <h1>Book an Appointment</h1>
          <p>Choose a service, your barber, and a time that works for you.</p>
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
                <div className="step-label">Step 1 · Service</div>
                <div className="field">
                  <label>Choose a service</label>
                  <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                    <option value="">Select a service…</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — {money(s.price)} ({s.duration} min)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="step-label">Step 2 · Barber</div>
                <div className="field">
                  <label>Choose your barber</label>
                  <select value={barberId} onChange={(e) => setBarberId(e.target.value)}>
                    {BARBERS.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="step-label">Step 3 · Date &amp; Time</div>
                <div className="field" style={{ marginBottom: 16 }}>
                  <label>Date</label>
                  <input
                    type="date"
                    value={date}
                    min={today()}
                    onChange={(e) => { setDate(e.target.value); setTime(''); }}
                  />
                </div>
                <label style={{ fontSize: '.85rem', color: 'var(--muted)', display: 'block', marginBottom: 10 }}>
                  Available times
                </label>
                <div className="slots">
                  {TIME_SLOTS.map((t) => {
                    const isTaken = taken.includes(t);
                    return (
                      <div
                        key={t}
                        className={`slot${isTaken ? ' taken' : ''}${time === t ? ' selected' : ''}`}
                        onClick={() => !isTaken && setTime(t)}
                      >
                        {t}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="step-label">Step 4 · Your Details</div>
                <div className="form-grid">
                  <div className="field"><label>Full name</label><input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} /></div>
                  <div className="field"><label>Phone</label><input type="tel" placeholder="08x-xxx-xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
                  <div className="field"><label>Email (optional)</label><input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                </div>
              </div>
            </div>

            {/* Right: summary */}
            <div className="card summary">
              <h3 style={{ marginBottom: 16 }}>Booking Summary</h3>
              <div className="summary-row"><span>Service</span><span>{service?.name || '—'}</span></div>
              <div className="summary-row"><span>Barber</span><span>{getBarber(barberId)?.name || '—'}</span></div>
              <div className="summary-row"><span>Date</span><span>{date || '—'}</span></div>
              <div className="summary-row"><span>Time</span><span>{time || '—'}</span></div>
              <div className="summary-row summary-total"><span style={{ color: 'var(--muted)' }}>Total</span><span>{service ? money(service.price) : '฿0'}</span></div>
              <button type="submit" className="btn btn-primary btn-block mt-2" disabled={submitting}>
                {submitting ? 'Booking…' : 'Confirm Booking'}
              </button>
              {notice && <div className={`notice notice-${notice.type}`}>{notice.msg}</div>}
              <p className="muted mt-2" style={{ fontSize: '.8rem', textAlign: 'center' }}>No payment required now. Pay in shop.</p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

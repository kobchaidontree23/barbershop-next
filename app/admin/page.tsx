'use client';

import Link from 'next/link';
import { useState, useCallback } from 'react';
import { money } from '@/lib/data';
import type { Booking, BookingStatus } from '@/lib/types';

const today = () => new Date().toISOString().split('T')[0];

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const load = useCallback(async () => {
    const res = await fetch('/api/bookings');
    if (res.ok) setBookings(await res.json());
  }, []);

  async function login() {
    setLoginError(false);
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      load();
    } else {
      setLoginError(true);
    }
  }

  async function logout() {
    await fetch('/api/login', { method: 'DELETE' });
    setAuthed(false);
    setBookings([]);
    setPassword('');
  }

  async function setStatus(id: string, status: BookingStatus) {
    await fetch(`/api/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function remove(id: string) {
    await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    load();
  }

  if (!authed) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ maxWidth: 400, margin: '40px auto' }}>
            <p className="eyebrow">Staff only</p>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Dashboard Login</h2>
            <div className="field" style={{ marginBottom: 16 }}>
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && login()}
              />
            </div>
            <button className="btn btn-primary btn-block" onClick={login}>Log In</button>
            {loginError && <div className="notice notice-err" style={{ marginTop: 12 }}>Incorrect password.</div>}
            <p className="muted mt-2" style={{ fontSize: '.8rem', textAlign: 'center' }}>
              Demo password: <strong>admin123</strong>
            </p>
          </div>
        </div>
      </section>
    );
  }

  const t = today();
  const totalCount = bookings.length;
  const todayCount = bookings.filter((b) => b.date === t && b.status !== 'cancelled').length;
  const pendingCount = bookings.filter((b) => b.status === 'pending').length;
  const revenue = bookings.filter((b) => b.status === 'confirmed').reduce((s, b) => s + b.price, 0);

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1 className="section-title" style={{ margin: 0 }}>Bookings</h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={load}>↻ Refresh</button>
            <button className="btn btn-ghost" onClick={logout}>Log out</button>
            <Link href="/" className="btn btn-ghost">← Site</Link>
          </div>
        </div>

        <div className="grid grid-4" style={{ marginBottom: 28 }}>
          <div className="card"><p className="muted" style={{ fontSize: '.85rem' }}>Total bookings</p><div className="section-title" style={{ margin: 0 }}>{totalCount}</div></div>
          <div className="card"><p className="muted" style={{ fontSize: '.85rem' }}>Today</p><div className="section-title" style={{ margin: 0 }}>{todayCount}</div></div>
          <div className="card"><p className="muted" style={{ fontSize: '.85rem' }}>Pending</p><div className="section-title" style={{ margin: 0 }}>{pendingCount}</div></div>
          <div className="card"><p className="muted" style={{ fontSize: '.85rem' }}>Confirmed revenue</p><div className="section-title gold" style={{ margin: 0 }}>{money(revenue)}</div></div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date / Time</th><th>Customer</th><th>Service</th><th>Barber</th>
                <th>Price</th><th>Status</th><th>Ref</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr><td colSpan={8} className="text-center muted" style={{ padding: 32 }}>No bookings yet.</td></tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.date}<br /><span className="muted">{b.time}</span></td>
                    <td>{b.name}<br /><span className="muted">{b.phone}</span></td>
                    <td>{b.serviceName}</td>
                    <td>{b.barberName}</td>
                    <td>{money(b.price)}</td>
                    <td><span className={`badge badge-${b.status}`}>{b.status}</span></td>
                    <td>{b.id}</td>
                    <td style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: '.78rem' }} onClick={() => setStatus(b.id, 'confirmed')}>Confirm</button>
                      <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: '.78rem' }} onClick={() => setStatus(b.id, 'cancelled')}>Cancel</button>
                      <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: '.78rem' }} onClick={() => remove(b.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

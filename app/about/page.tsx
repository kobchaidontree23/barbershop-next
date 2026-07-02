import Link from 'next/link';
import { SHOP, BARBERS } from '@/lib/data';

const initials = (name: string) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export const metadata = { title: 'About · Sharp & Co.' };

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Our story</p>
          <h1>About Sharp &amp; Co.</h1>
          <p>More than a haircut — a Bangkok institution since 2012.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="section-title">Craft, tradition, and a great chair.</h2>
            <p className="muted mt-0">Sharp &amp; Co. started as a single chair on Sukhumvit and grew into a neighbourhood favourite. We blend old-school barbering — straight razors, hot towels, honest advice — with the sharp, modern styles our clients ask for.</p>
            <p className="muted mt-2">Every visit is unhurried. We consult, we cut, and we make sure you leave looking exactly how you wanted (or better).</p>
            <Link href="/booking" className="btn btn-primary mt-2">Book your visit</Link>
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
            <div className="card"><div className="icon">🏆</div><h3>12+ Years</h3><p>Serving Bangkok with consistent, quality cuts.</p></div>
            <div className="card"><div className="icon">💈</div><h3>4 Barbers</h3><p>A dedicated crew, each with their own specialty.</p></div>
            <div className="card"><div className="icon">⭐</div><h3>4.9 Rating</h3><p>Loved by regulars and newcomers alike.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h2 className="section-title">Meet Your Barbers</h2>
          <div className="grid grid-4">
            {BARBERS.filter((b) => b.id !== 'any').map((b) => (
              <div className="barber" key={b.id}>
                <div className="avatar">{initials(b.name)}</div>
                <h3>{b.name}</h3>
                <div className="role">{b.role}</div>
                <p>{b.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid grid-2">
          <div>
            <h2 className="section-title">Opening Hours</h2>
            {SHOP.hours.map((h) => (
              <div className="hours-row" key={h.day}><span>{h.day}</span><span>{h.time}</span></div>
            ))}
          </div>
          <div>
            <h2 className="section-title">Find Us</h2>
            <div className="info-row"><span className="icon">📍</span><div><h4>Address</h4><p>{SHOP.address}</p></div></div>
            <div className="info-row"><span className="icon">📞</span><div><h4>Phone</h4><p>{SHOP.phone}</p></div></div>
            <div className="info-row"><span className="icon">✉️</span><div><h4>Email</h4><p>{SHOP.email}</p></div></div>
          </div>
        </div>
      </section>
    </>
  );
}

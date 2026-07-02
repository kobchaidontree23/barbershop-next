import Link from 'next/link';
import { SERVICES, BARBERS, money } from '@/lib/data';

const initials = (name: string) => name.split(' ').map((n) => n[0]).join('').slice(0, 2);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">Est. 2012 · Bangkok</p>
          <h1>Sharp cuts.<br />Sharper confidence.</h1>
          <p>A traditional barbershop experience with master barbers, hot-towel shaves, and precision fades — booked in seconds.</p>
          <div className="hero-actions">
            <Link href="/booking" className="btn btn-primary">Book an Appointment</Link>
            <Link href="/services" className="btn btn-ghost">View Services</Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            <div className="card"><div className="icon">✂️</div><h3>Master Barbers</h3><p>Skilled hands with years behind the chair, from classic scissor cuts to modern fades.</p></div>
            <div className="card"><div className="icon">🪒</div><h3>Hot Towel Shaves</h3><p>Traditional straight-razor shaves finished with a warm towel and premium products.</p></div>
            <div className="card"><div className="icon">📅</div><h3>Easy Booking</h3><p>Pick your barber, date, and time online. No waiting, no phone tag.</p></div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="section section-alt">
        <div className="container">
          <p className="eyebrow">What we do</p>
          <h2 className="section-title">Popular Services</h2>
          <p className="section-lead">Fair prices, no surprises. Full menu on the services page.</p>
          <div className="grid grid-2">
            {SERVICES.slice(0, 4).map((s) => (
              <div className="card" key={s.id}>
                <div className="service" style={{ border: 0, padding: 0 }}>
                  <div>
                    <div className="service-name">{s.name}</div>
                    <div className="service-desc">{s.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="service-price">{money(s.price)}</div>
                    <div className="service-dur">{s.duration} min</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2"><Link href="/services" className="btn btn-ghost">See full menu →</Link></div>
        </div>
      </section>

      {/* Barbers */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h2 className="section-title">Meet Your Barbers</h2>
          <p className="section-lead">A small, dedicated crew that takes pride in every cut.</p>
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

      {/* CTA */}
      <section className="section section-alt text-center">
        <div className="container">
          <h2 className="section-title">Ready for a fresh cut?</h2>
          <p className="section-lead" style={{ margin: '0 auto 28px' }}>Book your chair today — it only takes a minute.</p>
          <Link href="/booking" className="btn btn-primary">Book Now</Link>
        </div>
      </section>
    </>
  );
}

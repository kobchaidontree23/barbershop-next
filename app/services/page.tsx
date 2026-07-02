import Link from 'next/link';
import { SERVICES, money } from '@/lib/data';

export const metadata = { title: 'Services · Sharp & Co.' };

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Menu &amp; pricing</p>
          <h1>Our Services</h1>
          <p>Transparent pricing. Book any service online in under a minute.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {SERVICES.map((s) => (
            <div className="service" key={s.id}>
              <div>
                <div className="service-name">{s.name}</div>
                <div className="service-desc">{s.desc} · {s.duration} min</div>
              </div>
              <div className="service-dots" />
              <div className="service-price">{money(s.price)}</div>
            </div>
          ))}
          <div className="text-center mt-2">
            <Link href="/booking" className="btn btn-primary">Book a Service</Link>
          </div>
        </div>
      </section>
    </>
  );
}

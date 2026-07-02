'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SHOP } from '@/lib/data';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>Contact Us</h1>
          <p>Questions, big group bookings, or just want to say hi?</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2">
          <div>
            <h2 className="section-title">Visit the shop</h2>
            <div className="info-row"><span className="icon">📍</span><div><h4>Address</h4><p>{SHOP.address}</p></div></div>
            <div className="info-row"><span className="icon">📞</span><div><h4>Phone</h4><p>{SHOP.phone}</p></div></div>
            <div className="info-row"><span className="icon">✉️</span><div><h4>Email</h4><p>{SHOP.email}</p></div></div>
            <div className="info-row"><span className="icon">🕘</span><div><h4>Hours</h4><p>Mon–Sat · See <Link href="/about" className="gold">full hours</Link></p></div></div>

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
            <h2 className="section-title">Send a message</h2>
            <form
              className="form-grid"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div className="field"><label>Name</label><input type="text" required /></div>
              <div className="field"><label>Email</label><input type="email" required /></div>
              <div className="field"><label>Message</label><textarea rows={5} required /></div>
              <button type="submit" className="btn btn-primary btn-block">Send Message</button>
              {sent && (
                <div className="notice notice-ok">
                  Thanks! Your message has been noted. We&apos;ll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

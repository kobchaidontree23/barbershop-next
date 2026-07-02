import Link from 'next/link';
import { SHOP } from '@/lib/data';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 12 }}>
              Sharp<span>&amp;</span>Co.
            </div>
            <p>Classic cuts and modern style in the heart of Bangkok. Walk-ins welcome, bookings preferred.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/booking">Book Now</Link>
          </div>
          <div>
            <h4>Visit</h4>
            <p>{SHOP.address}</p>
            <p>{SHOP.phone}</p>
            <Link href="/admin">Staff Login</Link>
          </div>
        </div>
        <div className="footer-bottom">&copy; {year} {SHOP.name} Barbershop. All rights reserved.</div>
      </div>
    </footer>
  );
}

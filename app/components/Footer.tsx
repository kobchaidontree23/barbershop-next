'use client';

import Link from 'next/link';
import { SHOP } from '@/lib/data';
import { useI18n } from './LanguageProvider';

export default function Footer() {
  const { lang, t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 12 }}>
              guy<span>barber</span>
            </div>
            <p>{t.footer.blurb}</p>
          </div>
          <div>
            <h4>{t.footer.explore}</h4>
            <Link href="/about">{t.nav.about}</Link>
            <Link href="/services">{t.nav.services}</Link>
            <Link href="/gallery">{t.nav.gallery}</Link>
            <Link href="/booking">{t.nav.book}</Link>
          </div>
          <div>
            <h4>{t.footer.visit}</h4>
            <p>{SHOP.address[lang]}</p>
            <p>{SHOP.phone}</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {year} guybarber. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}

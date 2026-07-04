'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useI18n } from './LanguageProvider';
import { LANGS } from '@/lib/i18n';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container nav">
        <Link href="/" className="brand">
          guy<span>barber</span>
        </Link>
        <button className="nav-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          &#9776;
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={pathname === l.href ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <div className="lang-switch" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  className={`lang-btn${lang === l.code ? ' active' : ''}`}
                  onClick={() => setLang(l.code)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </li>
          <li>
            <Link href="/booking" className="btn btn-primary" onClick={() => setOpen(false)}>
              {t.nav.book}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

'use client';

import { useState, useCallback } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Globe, Menu, X } from 'lucide-react';

const SECTION_IDS = [
  { id: 'hero', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'basket', key: 'basket' },
  { id: 'gallery', key: 'gallery' },
  { id: 'goal', key: 'goal' },
  { id: 'donate', key: 'donate' },
  { id: 'impact', key: 'impact' },
] as const;

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  }, []);

  return (
    <header className="navbar" role="banner">
      <div className="navbar-container">
        <a
          href="#hero"
          className="navbar-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('hero');
          }}
        >
          {t('home')}
        </a>

        <nav className="navbar-nav" aria-label="Main navigation">
          {SECTION_IDS.filter((s) => s.id !== 'hero').map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              className="navbar-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
            >
              {t(key)}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link
            href="/"
            locale={locale === 'ar' ? 'en' : 'ar'}
            className="navbar-lang"
            aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="navbar-lang-icon size-5" aria-hidden />
            <span className="navbar-lang-text">{locale === 'ar' ? 'EN' : 'ع'}</span>
          </Link>

          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="navbar-menu"
            aria-label={mobileOpen ? t('close') : t('menu')}
          >
            {mobileOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="navbar-menu"
        className={`navbar-mobile ${mobileOpen ? 'navbar-mobile-open' : ''}`}
        role="dialog"
        aria-label="Mobile menu"
        aria-hidden={!mobileOpen}
      >
        <nav className="navbar-mobile-nav" aria-label="Mobile navigation">
          {SECTION_IDS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              className="navbar-mobile-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
            >
              {t(key)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

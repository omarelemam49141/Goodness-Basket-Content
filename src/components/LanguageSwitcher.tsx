'use client';

import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const otherLocale = locale === 'ar' ? 'en' : 'ar';
  const label = locale === 'ar' ? 'English' : 'العربية';

  return (
    <div className="language-switcher">
      <Link href="/" locale={otherLocale} className="lang-btn">
        <span className="lang-icon">🌐</span>
        <span className="lang-text">{label}</span>
      </Link>
    </div>
  );
}

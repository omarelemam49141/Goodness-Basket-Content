import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Amiri, Cairo } from 'next/font/google';
import { generatePageMetadata } from '@/lib/seo/generate-page-metadata';
import '../globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!['ar', 'en'].includes(locale)) {
    return {};
  }
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    ...(await generatePageMetadata({
      locale: locale as 'ar' | 'en',
      title: {
        ar: 'محتويات شنطة الخير - حملة رمضان الخيرية',
        en: 'Goodness Basket Contents - Ramadan Charity Campaign',
      },
      description: {
        ar: 'مبادرة خيرية لتوزيع سلال رمضان على الأسر المحتاجة',
        en: 'A charitable initiative to distribute Ramadan baskets to needy families',
      },
    })),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Ensure that the incoming `locale` is valid
  if (!['ar', 'en'].includes(locale)) {
    notFound();
  }
 
  // Load messages directly (avoids next-intl config resolution with Next 16 / Turbopack)
  const messages = (await import(`../../../messages/${locale}.json`)).default;
 
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <link rel="stylesheet" href="/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body className={`${cairo.className} ${amiri.variable} ${cairo.variable}`}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

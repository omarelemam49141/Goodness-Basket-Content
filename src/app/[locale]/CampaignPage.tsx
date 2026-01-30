'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import Gallery from '@/components/Gallery';

const INSTAPAY_URL = 'https://ipn.eg/S/abomassa4/instapay/3LUFe6';
const WHATSAPP_URL = 'https://chat.whatsapp.com/EL2re4wvw616uqMvYsqxZf';
const PHONE = '+201026251907';

export default function CampaignPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <>
      {/* Language Switcher */}
      <div className="language-switcher">
        <Link href="/" locale={locale === 'ar' ? 'en' : 'ar'} className="lang-btn">
          <span className="lang-icon">🌐</span>
          <span className="lang-text">{locale === 'ar' ? 'English' : 'العربية'}</span>
        </Link>
      </div>

      {/* Hero */}
      <section className="hero" id="hero">
        <div className="hero-pattern" />
        <div className="container">
          <div className="hero-content">
            <div className="moon-crescent">🌙</div>
            <h1 className="hero-title">{t('hero.title')}</h1>
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
            <div className="hero-campaign">
              <h2 className="campaign-goal">{t('hero.campaign')}</h2>
            </div>
            <div className="hero-cta">
              <a href="#donate" className="btn btn-primary">{t('hero.cta')}</a>
              <a href="#about" className="btn btn-secondary">{t('hero.learn')}</a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>{t('hero.scroll')}</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('about.title')}</h2>
            <div className="title-divider" />
          </div>
          <div className="about-content">
            <div className="about-text">
              <p className="lead">{t('about.lead')}</p>
              <p>{t('about.description')}</p>
              <div className="quote-box">
                <p className="quote-text">{t('about.quote')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Basket */}
      <section className="basket-details" id="basket">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('basket.title')}</h2>
            <div className="title-divider" />
            <p className="section-subtitle">{t('basket.subtitle')}</p>
          </div>
          <div className="basket-grid">
            <div className="basket-category">
              <div className="category-icon">🌾</div>
              <h3 className="category-title">{t('basket.rice.title')}</h3>
              <ul className="category-items">
                <li>{t('basket.rice.item1')}</li>
                <li>{t('basket.rice.item2')}</li>
              </ul>
            </div>
            <div className="basket-category">
              <div className="category-icon">🫘</div>
              <h3 className="category-title">{t('basket.legumes.title')}</h3>
              <ul className="category-items">
                <li>{t('basket.legumes.item1')}</li>
                <li>{t('basket.legumes.item2')}</li>
                <li>{t('basket.legumes.item3')}</li>
                <li>{t('basket.legumes.item4')}</li>
              </ul>
            </div>
            <div className="basket-category">
              <div className="category-icon">🫗</div>
              <h3 className="category-title">{t('basket.oils.title')}</h3>
              <ul className="category-items">
                <li>{t('basket.oils.item1')}</li>
                <li>{t('basket.oils.item2')}</li>
              </ul>
            </div>
            <div className="basket-category">
              <div className="category-icon">🍳</div>
              <h3 className="category-title">{t('basket.essentials.title')}</h3>
              <ul className="category-items">
                <li>{t('basket.essentials.item1')}</li>
                <li>{t('basket.essentials.item2')}</li>
                <li>{t('basket.essentials.item3')}</li>
                <li>{t('basket.essentials.item4')}</li>
              </ul>
            </div>
            <div className="basket-category">
              <div className="category-icon">🌙</div>
              <h3 className="category-title">{t('basket.ramadan.title')}</h3>
              <ul className="category-items">
                <li>{t('basket.ramadan.item1')}</li>
                <li>{t('basket.ramadan.item2')}</li>
                <li>{t('basket.ramadan.item3')}</li>
                <li>{t('basket.ramadan.item4')}</li>
              </ul>
            </div>
          </div>
          <div className="basket-price-box">
            <div className="price-label">{t('basket.total')}</div>
            <div className="price-amount">
              <span>700</span> <span>{t('basket.currency')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="vip-gallery" id="gallery">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('gallery.title')}</h2>
            <div className="title-divider" />
            <p className="section-subtitle">{t('gallery.subtitle')}</p>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Goal */}
      <section className="campaign-goal" id="goal">
        <div className="container">
          <div className="goal-content">
            <h2 className="goal-title">{t('goal.title')}</h2>
            <div className="goal-amount">
              <span className="goal-number">200,000</span>
              <span className="goal-currency">{t('goal.currency')}</span>
            </div>
            <p className="goal-description">{t('goal.description')}</p>
            <div className="packages">
              <div className="package-card">
                <div className="package-icon">📦</div>
                <h3 className="package-name">{t('goal.package1.name')}</h3>
                <div className="package-price">700 {t('goal.currency')}</div>
              </div>
              <div className="package-card">
                <div className="package-icon">🎁</div>
                <h3 className="package-name">{t('goal.package2.name')}</h3>
                <div className="package-price">300 {t('goal.currency')}</div>
              </div>
            </div>
            <div className="share-reward">
              <p>{t('goal.share')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section className="donate" id="donate">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('donate.title')}</h2>
            <div className="title-divider" />
            <p className="section-subtitle">{t('donate.subtitle')}</p>
          </div>
          <div className="donation-methods">
            <div className="method-card">
              <div className="method-icon">📱</div>
              <h3 className="method-title">{t('donate.phone.title')}</h3>
              <a href={`tel:${PHONE}`} className="method-link">{PHONE}</a>
              <p className="method-description">{t('donate.phone.description')}</p>
            </div>
            <div className="method-card featured">
              <div className="method-icon">💳</div>
              <h3 className="method-title">{t('donate.instapay.title')}</h3>
              <a href={INSTAPAY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {t('donate.instapay.button')}
              </a>
              <p className="method-description">{t('donate.instapay.description')}</p>
            </div>
            <div className="method-card">
              <div className="method-icon">💬</div>
              <h3 className="method-title">{t('donate.whatsapp.title')}</h3>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                {t('donate.whatsapp.button')}
              </a>
              <p className="method-description">{t('donate.whatsapp.description')}</p>
            </div>
          </div>
          <div className="donate-cta">
            <p className="cta-quote">{t('donate.cta.quote')}</p>
            <p className="cta-text" style={{ whiteSpace: 'pre-line' }}>{t('donate.cta.text')}</p>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="impact" id="impact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('impact.title')}</h2>
            <div className="title-divider" />
          </div>
          <div className="impact-stats">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-number">2023</div>
              <div className="stat-label">{t('impact.year2023')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-number">2024</div>
              <div className="stat-label">{t('impact.year2024')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-number">2025</div>
              <div className="stat-label">{t('impact.year2025')}</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">❤️</div>
              <div className="stat-number">∞</div>
              <div className="stat-label">{t('impact.love')}</div>
            </div>
          </div>
          <div className="testimonial">
            <p className="testimonial-text">{t('impact.testimonial')}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">{t('footer.about')}</h3>
              <p className="footer-text">{t('footer.description')}</p>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">{t('footer.contact')}</h3>
              <ul className="footer-links">
                <li>📱 <a href={`tel:${PHONE}`}>{PHONE}</a></li>
                <li>💳 <a href={INSTAPAY_URL} target="_blank" rel="noopener noreferrer">InstaPay</a></li>
                <li>💬 <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{locale === 'ar' ? 'مجموعة WhatsApp' : 'WhatsApp group'}</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3 className="footer-title">{t('footer.share')}</h3>
              <p className="footer-text">{t('footer.shareText')}</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t('footer.copyright')}</p>
            <p className="footer-verse">{t('footer.verse')}</p>
          </div>
        </div>
      </footer>
    </>
  );
}

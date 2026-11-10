'use client';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';

export default function CookieSettingsClient() {
  const t = useTranslations('cookieSettings');
  return <div className="section pt-24">
    <Link href="/" className="inline-flex mb-8 text-sm" style={{color: 'var(--accent)'}}>← {t('backHome')}</Link>
    <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">{t('title')}</h1>
    <p className="text-sm mb-8" style={{color: 'var(--text-muted)'}}>{t('lastUpdated')}</p>
    <p className="mb-10 leading-relaxed max-w-3xl">{t('intro')}</p>
    <div className="space-y-6 max-w-3xl">{(['local', 'external', 'browser'] as const).map(key =>
      <section className="review-card" key={key}>
        <h2 className="font-serif text-xl font-semibold mb-3">{t(`${key}Title`)}</h2>
        <p className="leading-relaxed" style={{color: 'var(--text-secondary)'}}>{t(key)}</p>
      </section>
    )}</div>
  </div>;
}

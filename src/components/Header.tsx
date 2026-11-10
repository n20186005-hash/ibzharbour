'use client';
import { useTranslations, useLocale } from 'next-intl';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const t = useTranslations('header');
  const locale = useLocale();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-primary) 85%, transparent)' }}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <a href={`/${locale}`} className="font-serif text-base md:text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
          Ibiza Harbour
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <a href={`/${locale}#attractions`} className="hover:opacity-70 transition-opacity">{t('nearby')}</a>
          <a href={`/${locale}#about`} className="hover:opacity-70 transition-opacity">{t('home')}</a>
          <a href={`/${locale}#gallery`} className="hover:opacity-70 transition-opacity">{t('gallery')}</a>
          <a href={`/${locale}#reviews`} className="hover:opacity-70 transition-opacity">{t('reviews')}</a>
          <a href={`/${locale}#map`} className="hover:opacity-70 transition-opacity">{t('map')}</a>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
      <details className="md:hidden px-4 pb-2" style={{backgroundColor: 'var(--bg-primary)'}}>
        <summary className="cursor-pointer text-sm" style={{color: 'var(--accent)'}}>{t('menu')}</summary>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 py-3 text-sm" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>
          <a href={`/${locale}#attractions`}>{t('nearby')}</a>
          <a href={`/${locale}#about`}>{t('home')}</a>
          <a href={`/${locale}#gallery`}>{t('gallery')}</a>
          <a href={`/${locale}#reviews`}>{t('reviews')}</a>
          <a href={`/${locale}#map`}>{t('map')}</a>
        </nav>
      </details>
    </header>
  );
}

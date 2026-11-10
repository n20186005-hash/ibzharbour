import {attractions, attractionLabels, type AttractionLocale} from '@/content/attractions';

export default function NearbyAttractions({locale}: {locale: AttractionLocale}) {
  const labels = attractionLabels[locale];
  return <section id="attractions" className="section">
    <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">{labels.nearby}</h2>
    <p className="mb-8" style={{color: 'var(--text-secondary)'}}>{labels.intro}</p>
    <div className="grid md:grid-cols-3 gap-5">
      {attractions[locale].map(page => <a key={page.slug} href={`/${locale}/attractions/${page.slug}`} className="review-card block">
        <h3 className="font-serif text-xl font-semibold mb-3">{page.title}</h3>
        <p className="mb-5" style={{color: 'var(--text-secondary)'}}>{page.description}</p>
        <span style={{color: 'var(--accent)'}}>{labels.open} →</span>
      </a>)}
    </div>
  </section>;
}

import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {attractions, attractionLocales, attractionLabels, isAttractionLocale, checkedDate} from '@/content/attractions';

const origin = 'https://www.ibzharbour.com';
type Params = {params: Promise<{locale: string; slug: string}>};
function findPage(locale: string, slug: string) {
  if (!isAttractionLocale(locale)) return undefined;
  return attractions[locale].find(page => page.slug === slug);
}
export function generateStaticParams() {
  return attractionLocales.flatMap(locale => attractions[locale].map(page => ({locale, slug: page.slug})));
}
export async function generateMetadata({params}: Params) {
  const {locale, slug} = await params;
  const page = findPage(locale, slug);
  if (!page) return {robots: {index: false, follow: false}};
  const url = `${origin}/${locale}/attractions/${slug}`;
  return {title: page.title, description: page.description,
    alternates: {canonical: url, languages: Object.fromEntries([
      ...attractionLocales.map(l => [l, `${origin}/${l}/attractions/${slug}`]),
      ['x-default', `${origin}/es/attractions/${slug}`]
    ])},
    openGraph: {title: page.title, description: page.description, url, type: 'article'},
    twitter: {card: 'summary', title: page.title, description: page.description}
  };
}
export default async function AttractionPage({params}: Params) {
  const {locale, slug} = await params;
  if (!isAttractionLocale(locale)) notFound();
  const page = findPage(locale, slug);
  if (!page) notFound();
  setRequestLocale(locale);
  const l = attractionLabels[locale];
  const url = `${origin}/${locale}/attractions/${slug}`;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(page.mapQuery)}`;
  const schema = [
    {'@context': 'https://schema.org', '@type': 'Article', headline: page.title, description: page.description,
      inLanguage: locale, mainEntityOfPage: url, datePublished: checkedDate, dateModified: checkedDate,
      author: {'@type': 'Organization', name: 'Ibiza Harbour'},
      publisher: {'@type': 'Organization', name: 'Ibiza Harbour'}, citation: page.sources.map(source => source.url)},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ibiza Harbour', item: `${origin}/${locale}`},
      {'@type': 'ListItem', position: 2, name: page.title, item: url}]},
    {'@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(faq => ({
      '@type': 'Question', name: faq.question, acceptedAnswer: {'@type': 'Answer', text: faq.answer}}))}
  ];
  const list = (items: string[], ordered = false) => ordered
    ? <ol className="attraction-route">{items.map((text, i) => <li key={i}>{text}</li>)}</ol>
    : <ul className="attraction-list">{items.map((text, i) => <li key={i}>{text}</li>)}</ul>;
  return <article className="attraction-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
    <header className="attraction-hero">
      <div className="attraction-inner">
        <a href={`/${locale}`} className="attraction-back">← {l.home}</a>
        <p className="attraction-eyebrow">Eivissa · {l.nearby}</p>
        <h1>{page.title}</h1><p className="attraction-tagline">{page.tagline}</p>
        <a className="btn-primary" href={mapUrl} target="_blank" rel="noopener noreferrer">{l.mapLink} ↗</a>
      </div>
    </header>
    <div className="attraction-inner attraction-body">
      <nav className="attraction-toc" aria-label={l.contents}>{['highlights','facts','transport','route','map'].map(id =>
        <a key={id} href={`#${id}`}>{l[id as 'highlights'|'facts'|'transport'|'route'|'map']}</a>)}</nav>
      <section><h2>{l.about}</h2><p>{page.intro}</p><div className="attraction-advice"><h3>{l.tips}</h3>{list(page.tips)}</div></section>
      <section id="highlights"><h2>{l.highlights}</h2><div className="grid md:grid-cols-3 gap-5">{page.highlights.map(item => <div className="review-card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></div>)}</div></section>
      <section id="facts"><h2>{l.facts}</h2><dl className="attraction-facts">{page.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl></section>
      <section><h2>{l.hours}</h2><p>{page.hours}</p></section>
      <section><h2>{l.admission}</h2><p>{page.admission}</p></section>
      <section id="transport"><h2>{l.transport}</h2><p>{page.transport}</p></section>
      <section><h2>{l.history}</h2>{page.history.map(item => <div key={item.title} className="attraction-story"><h3>{item.title}</h3><p>{item.text}</p></div>)}</section>
      <section id="route"><h2>{l.route}</h2>{list(page.route, true)}</section>
      <section><h2>{l.notices}</h2>{list(page.notices)}</section>
      <section><h2>{l.photos}</h2>{list(page.photos)}</section>
      <section><h2>{l.stay}</h2><p>{page.stay}</p></section>
      <section><h2>{l.faq}</h2>{page.faqs.map(faq => <details className="attraction-faq" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      <section id="map"><h2>{l.map}</h2><p>{page.address}</p><a className="btn-primary" href={mapUrl} target="_blank" rel="noopener noreferrer">{l.mapLink} ↗</a></section>
      <section><h2>{l.related}</h2><div className="grid md:grid-cols-2 gap-5">{attractions[locale].filter(other => other.slug !== slug).map(other => <a className="review-card" key={other.slug} href={`/${locale}/attractions/${other.slug}`}><h3>{other.title}</h3><p>{other.description}</p></a>)}</div><p className="mt-6"><a href={`/${locale}/ibiza-port-to-dalt-vila`}>{locale === 'es' ? 'Ruta del puerto a Dalt Vila' : locale === 'fr' ? 'Du port à Dalt Vila' : locale === 'zh-Hant' ? '港口到 Dalt Vila 步行指南' : 'Harbour to Dalt Vila walking guide'} →</a></p></section>
      <section className="attraction-sources"><h2>{l.sources}</h2><p>{l.editorial} · <time dateTime={checkedDate}>{checkedDate}</time></p><ul>{page.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}</ul></section>
    </div>
  </article>;
}

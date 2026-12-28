import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {isAttractionLocale, attractionLocales, type AttractionLocale} from '@/content/attractions';
import {itinerary, itinerarySlug} from '@/content/port-itineraries';

const origin = 'https://www.ibzharbour.com';
const {urls, paths, ids, alts, mapPaths} = itinerary;
const officialLinks = [[0, 1], [2], [3], [4], [5]];
type PageProps = {params: Promise<{locale: string}>};
const localPath = (locale: string) => `/${locale}/${itinerarySlug}`;

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {locale} = await params;
  if (!isAttractionLocale(locale)) notFound();
  const {title, meta, desc} = itinerary.copy[locale];
  const url = origin + localPath(locale);
  return {
    title: meta,
    description: desc,
    alternates: {
      canonical: url,
      languages: Object.fromEntries([
        ...attractionLocales.map(language => [language, origin + localPath(language)]),
        ['x-default', origin + localPath('es')]
      ])
    },
    openGraph: {title, description: desc, url, type: 'article'}
  };
}

function MapPanel({locale, city}: {locale: AttractionLocale; city: boolean}) {
  const name = alts[locale][city ? 0 : 1];
  return <figure className="review-card min-w-0">
    <figcaption className="font-semibold">{name}</figcaption>
    <svg aria-label={name} role="img" width="320" height={city ? 180 : 270}
      viewBox={city ? '0 0 320 180' : '0 0 320 270'} className="block w-full h-auto rounded-lg" fontFamily="sans-serif">
      <rect width="320" height={city ? 180 : 270} fill="#cce9ed" />
      <path fill="#f7eed8" d={city
        ? 'M0 0H320V43L284 53L261 66L252 84L221 81L215 97L185 104L164 139L109 159L0 176Z'
        : 'M101 12L143 25L174 16L210 42L225 69L206 99L206 125L174 162L159 190L170 213L152 248L113 250L85 216L60 199L61 164L40 145L49 114L44 85L69 58Z'} />
      <text x="293" y="25" fill="#24434a" fontSize="13">{locale === 'zh-Hant' ? '北' : 'N'} ↑</text>
      <text x={city ? 197 : 149} y={city ? 121 : 160} fill="#24434a" fontSize="13">Eivissa</text>
      {mapPaths.filter(route => route.city === city).map(route =>
        <g key={route.d}>
          <path d={route.d} fill="none" stroke={route.color} strokeWidth="4" strokeDasharray="6 4" />
          {route.dots.map(([x, y], index) =>
            <g key={x}>
              <circle cx={x} cy={y} r="9" fill={route.color} stroke="#fff" strokeWidth="1.5" />
              <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize="11">{index + 1}</text>
            </g>)}
        </g>)}
    </svg>
  </figure>;
}

export default async function ItineraryPage({params}: PageProps) {
  const {locale} = await params;
  if (!isAttractionLocale(locale)) notFound();
  setRequestLocale(locale);
  const copy = itinerary.copy[locale];
  return <article className="attraction-page">
    <header className="attraction-hero">
      <div className="attraction-inner">
        <a className="attraction-back" href={`/${locale}`}>← {copy.home}</a>
        <h1>{copy.title}</h1>
        <p className="attraction-tagline">{copy.intro}</p>
      </div>
    </header>
    <div className="attraction-inner attraction-body">
      <section>
        <h2>{copy.map}</h2>
        <p>{copy.mapNote}</p>
        <div className="grid gap-4 items-start sm:grid-cols-2">
          <MapPanel locale={locale} city />
          <MapPanel locale={locale} city={false} />
        </div>
        <nav className="attraction-toc" aria-label={copy.map}>
          {copy.routes.map(([name], routeIndex) =>
            <a href={`#${ids[routeIndex]}`} key={name}>
              <span aria-hidden="true" style={{color: mapPaths[routeIndex].color}}>● </span>{name}
            </a>)}
        </nav>
        <p><a href={urls[6]}>{copy.city}</a> · <a href={`/${locale}/ibiza-harbour-map`}>{copy.port}</a></p>
      </section>
      {copy.routes.map(([name, summary, advice, firstLink, secondLink, stops], routeIndex) =>
        <section id={ids[routeIndex]} key={name}>
          <h2>{name}</h2>
          <p className="font-semibold">{summary}</p>
          <ol className="attraction-route">
            {stops.map(([stop, details], stopIndex) => {
              const path = paths[routeIndex][stopIndex];
              return <li key={stop}>
                <h3 className="font-semibold">{path ? <a href={`/${locale}/${path}`}>{stop}</a> : stop}</h3>
                <p>{details}</p>
              </li>;
            })}
          </ol>
          <p>{advice}</p>
          <div className="grid gap-2 sm:flex sm:flex-wrap">
            {officialLinks[routeIndex].map((source, index) =>
              <a key={source} href={urls[source]} className="btn-primary w-full min-h-[48px] justify-center text-center whitespace-normal sm:w-auto">
                {index === 0 ? firstLink : secondLink} ↗
              </a>)}
          </div>
        </section>)}
      <section>
        <h2>{copy.tipsTitle}</h2>
        <ul className="attraction-list">{copy.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
        <p><a href={urls[7]}>{alts[locale][2]}</a> · <a href={urls[8]}>{alts[locale][3]}</a> · <a href={urls[9]}>Trasmapi</a> · <a href={urls[10]}>Baleària</a></p>
      </section>
      <section>
        <h2>{copy.faqTitle}</h2>
        {copy.faqs.map(([question, answer]) =>
          <details className="attraction-faq" key={question}>
            <summary>{question}</summary><p>{answer}</p>
          </details>)}
      </section>
    </div>
  </article>;
}

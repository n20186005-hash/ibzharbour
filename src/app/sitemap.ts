import {itinerarySlug} from '@/content/port-itineraries';
import {attractions, attractionLocales} from '@/content/attractions';
import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {allSeoGuideSlugs} from '@/content/seo-guides';

const baseUrl = 'https://www.ibzharbour.com';
const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 0.9 : 0.3
      });
    }

    entries.push({
      url: `${baseUrl}/${locale}/${itinerarySlug}`,
      changeFrequency: 'monthly',
      priority: 0.8
    });

    for (const slug of allSeoGuideSlugs) {
      entries.push({
        url: `${baseUrl}/${locale}/${slug}`,
        changeFrequency: 'weekly',
        priority: 0.8
      });
    }
  }

  for (const locale of attractionLocales) {
    for (const page of attractions[locale]) {
      entries.push({url: `${baseUrl}/${locale}/attractions/${page.slug}`, lastModified: new Date('2026-11-10'), changeFrequency: 'monthly', priority: 0.8});
    }
  }
  return entries;
}

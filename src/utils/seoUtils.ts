import type { CalendarEvent, CountryMeta } from '../types/calendar';

export const SITE_URL = 'https://daypulse-eight.vercel.app';

export function buildEventsJsonLd(
  country: CountryMeta,
  year: number,
  events: CalendarEvent[]
): Record<string, unknown> {
  const featured = events
    .filter((e) => e.category === 'public' || e.category === 'observance')
    .slice(0, 10);

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${country.name} Public Holidays & Special Events (${year})`,
    url: `${SITE_URL}/?country=${country.code}`,
    numberOfItems: featured.length,
    itemListElement: featured.map((ev, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Event',
        name: ev.name,
        startDate: ev.date,
        endDate: ev.date,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Country',
          name: country.name,
        },
        description:
          ev.description ??
          `${ev.name} observed in ${country.name}.`,
      },
    })),
  };
}

export function syncDocumentSeo(
  country: CountryMeta,
  year: number,
  events: CalendarEvent[]
): Record<string, unknown> {
  const title = `${country.name} Live Clock & ${year} Holidays — Daypulse`;
  document.title = title;

  const description = `Live local time, 3D Earth globe, ${year} public holidays, observances, and countdowns for ${country.name} (${country.code}) on Daypulse.`;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description);
  }

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', `${SITE_URL}/?country=${country.code}`);
  }

  const schemaObj = buildEventsJsonLd(country, year, events);
  const scriptId = 'daypulse-events-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj, null, 2);

  return schemaObj;
}

export interface GoogleToolLink {
  id: string;
  title: string;
  description: string;
  href: string;
}

export function getGoogleToolLinks(targetUrl: string): GoogleToolLink[] {
  const encoded = encodeURIComponent(targetUrl);
  return [
    {
      id: 'gsc',
      title: 'Google Search Console',
      description: 'Inspect URLs, submit sitemap.xml, and view crawl & index coverage.',
      href: `https://search.google.com/search-console?resource_id=${encoded}`,
    },
    {
      id: 'rich-results',
      title: 'Rich Results Test',
      description: 'Test Schema.org Event & WebApplication JSON-LD eligibility.',
      href: `https://search.google.com/test/rich-results?url=${encoded}`,
    },
    {
      id: 'pagespeed',
      title: 'PageSpeed Insights',
      description: 'Audit Core Web Vitals, SEO score, and mobile performance.',
      href: `https://pagespeed.web.dev/analysis?url=${encoded}`,
    },
    {
      id: 'schema-validator',
      title: 'Schema Markup Validator',
      description: 'Validate structured JSON-LD metadata emitted for this page.',
      href: `https://validator.schema.org/#url=${encoded}`,
    },
  ];
}

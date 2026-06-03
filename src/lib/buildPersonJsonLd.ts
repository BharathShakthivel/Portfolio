import { contact, jsonLdPerson, site } from '@/content/site'

/** schema.org Person — fed from `site.ts` so you keep one source of truth. */
export function buildPersonJsonLd(): Record<string, unknown> {
  const person: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.title,
    description: site.meta.description,
    url: site.meta.canonicalUrl,
    sameAs: contact.social.map((s) => s.href),
    address: {
      '@type': 'PostalAddress',
      addressLocality: jsonLdPerson.addressLocality,
      addressCountry: jsonLdPerson.addressCountry,
    },
  }

  if (jsonLdPerson.includeEmail) {
    person.email = contact.email
  }

  if (jsonLdPerson.image) {
    person.image = jsonLdPerson.image
  }

  return person
}

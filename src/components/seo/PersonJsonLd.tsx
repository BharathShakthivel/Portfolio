import { buildPersonJsonLd } from '@/lib/buildPersonJsonLd'

export function PersonJsonLd() {
  const json = JSON.stringify(buildPersonJsonLd())

  return (
    <script
      type="application/ld+json"
      // JSON from our own builder — safe for structured data injection.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}

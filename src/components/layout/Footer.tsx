import { CvDownloadLink } from '@/components/ui/CvDownloadLink'
import { contact, footer } from '@/content/site'

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between md:px-12 lg:px-8">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{footer.note}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          {contact.social.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-neutral-700 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-100"
            >
              {s.label}
            </a>
          ))}
          <a
            href={`mailto:${contact.email}`}
            className="text-neutral-700 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-100"
          >
            {contact.email}
          </a>
          <CvDownloadLink className="text-neutral-700 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-100">
            CV (PDF)
          </CvDownloadLink>
        </div>
      </div>
    </footer>
  )
}

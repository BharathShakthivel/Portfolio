import { CvDownloadLink } from '@/components/ui/CvDownloadLink'
import { hero } from '@/content/site'

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-28 border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-5xl flex-col justify-center px-5 pb-24 pt-16 sm:px-8 md:min-h-[calc(100svh-4rem)] md:px-12 md:pb-28 md:pt-20 lg:px-8">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
          {hero.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl md:text-6xl"
        >
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg">
          {hero.subtext}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={hero.primaryCta.href}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus-visible:outline-neutral-100"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-neutral-300 bg-transparent px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-400 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400 dark:border-neutral-600 dark:text-neutral-100 dark:hover:border-neutral-500 dark:hover:bg-neutral-900/60"
          >
            {hero.secondaryCta.label}
          </a>
          <CvDownloadLink className="inline-flex min-h-[44px] items-center justify-center px-1 py-2.5 text-sm font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100" />
        </div>
      </div>
    </section>
  )
}

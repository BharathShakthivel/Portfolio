import { SectionHeading } from '@/components/ui/SectionHeading'
import { about } from '@/content/site'

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 border-b border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={about.heading} />
        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

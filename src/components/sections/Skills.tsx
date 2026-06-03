import { SectionHeading } from '@/components/ui/SectionHeading'
import { skills } from '@/content/site'

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 border-b border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={skills.heading} />
        <ul className="grid gap-8 sm:grid-cols-2">
          {skills.categories.map((cat) => (
            <li key={cat.name}>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {cat.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li key={item}>
                    <span className="inline-flex rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

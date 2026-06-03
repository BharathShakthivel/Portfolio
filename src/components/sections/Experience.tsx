import { SectionHeading } from '@/components/ui/SectionHeading'
import { experience } from '@/content/site'

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-28 border-b border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={experience.heading} intro={experience.intro} />
        <ol className="space-y-12 border-l border-neutral-200 pl-6 dark:border-neutral-800 sm:pl-8">
          {experience.roles.map((role) => (
            <li key={role.company + role.period} className="relative">
              <span
                className="absolute top-1.5 -left-6 h-2 w-2 -translate-x-1/2 rounded-full bg-neutral-400 dark:bg-neutral-500 sm:-left-8"
                aria-hidden
              />
              <div className="space-y-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
                      {role.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <p className="shrink-0 text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                    {role.period}
                  </p>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {role.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span
                        className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500"
                        aria-hidden
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

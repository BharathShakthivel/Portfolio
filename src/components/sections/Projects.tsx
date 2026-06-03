import { SectionHeading } from '@/components/ui/SectionHeading'
import { projects } from '@/content/site'

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-28 border-b border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={projects.heading} intro={projects.intro} />
        <ul className="grid gap-6 lg:grid-cols-3">
          {projects.items.map((p) => (
            <li key={p.title}>
              <article className="flex h-full flex-col rounded-lg border border-neutral-200 bg-neutral-50 p-6 transition-shadow hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {p.description}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {p.stack.join(' · ')}
                </p>
                <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium">
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-neutral-900 underline-offset-4 transition-colors hover:underline dark:text-neutral-100"
                  >
                    GitHub
                  </a>
                  {p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                      Live demo
                    </a>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

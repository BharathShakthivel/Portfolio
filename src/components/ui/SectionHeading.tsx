type SectionHeadingProps = {
  title: string
  intro?: string
}

export function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <header className="mb-10">
      <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {intro}
        </p>
      ) : null}
    </header>
  )
}

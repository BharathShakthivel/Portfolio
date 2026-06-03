export function RepoCardSkeleton() {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
      <div className="h-4 w-40 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
      <div className="mt-3 h-3 w-full animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
      <div className="mt-2 h-3 w-4/5 animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
      <div className="mt-4 h-3 w-24 animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
    </div>
  )
}

export function RepoGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <RepoCardSkeleton />
        </li>
      ))}
    </ul>
  )
}

import { SectionHeading } from '@/components/ui/SectionHeading'
import { RepoGridSkeleton } from '@/components/ui/Skeletons'
import { githubSection } from '@/content/site'
import { useGitHubRepos } from '@/hooks/useGitHubRepos'

export function GitHubRepos() {
  const { username, state } = useGitHubRepos()

  return (
    <section
      id="repos"
      className="scroll-mt-28 border-b border-neutral-200 bg-neutral-50 py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={githubSection.heading} intro={githubSection.intro} />

        {!username ? (
          <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            Add <code className="rounded bg-neutral-200 px-1.5 py-0.5 text-xs dark:bg-neutral-800">VITE_GITHUB_USERNAME</code> to{' '}
            <code className="rounded bg-neutral-200 px-1.5 py-0.5 text-xs dark:bg-neutral-800">.env</code> to load your public
            repositories here.
          </p>
        ) : null}

        {username && state.status === 'loading' ? <RepoGridSkeleton /> : null}

        {username && state.status === 'error' ? (
          <p className="text-sm text-red-700 dark:text-red-400" role="alert">
            {state.message}
          </p>
        ) : null}

        {username && state.status === 'success' ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {state.data.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block h-full rounded-lg border border-neutral-200 bg-white p-5 transition-shadow hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">{repo.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {repo.description?.trim() || 'No description provided.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                    {repo.language ? <span>{repo.language}</span> : null}
                    <span>{repo.stargazers_count} stars</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}

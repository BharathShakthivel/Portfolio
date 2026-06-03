import { useEffect, useState } from 'react'
import type { GitHubRepo } from '@/types/github'

const envUser = import.meta.env.VITE_GITHUB_USERNAME
const username =
  typeof envUser === 'string' && envUser.trim().length > 0 ? envUser.trim() : undefined

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: GitHubRepo[] }
  | { status: 'error'; message: string }

export function useGitHubRepos() {
  const [state, setState] = useState<State>(
    username ? { status: 'loading' } : { status: 'idle' },
  )

  useEffect(() => {
    if (!username) {
      setState({ status: 'idle' })
      return
    }

    const user = username
    const controller = new AbortController()

    async function run() {
      setState({ status: 'loading' })
      try {
        const url = `https://api.github.com/users/${encodeURIComponent(
          user,
        )}/repos?sort=updated&per_page=6&type=owner`
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!res.ok) {
          const msg =
            res.status === 404
              ? 'User not found. Check VITE_GITHUB_USERNAME.'
              : `GitHub API error (${res.status}).`
          setState({ status: 'error', message: msg })
          return
        }
        const data = (await res.json()) as GitHubRepo[]
        setState({ status: 'success', data })
      } catch (e) {
        if (controller.signal.aborted) return
        const message = e instanceof Error ? e.message : 'Request failed.'
        setState({ status: 'error', message })
      }
    }

    void run()
    return () => controller.abort()
  }, [])

  return { username, state }
}

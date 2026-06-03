import type { FormEvent } from 'react'
import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { contact } from '@/content/site'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'visitor'}`)
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, '', message].join('\n'),
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="scroll-mt-28 border-b border-neutral-200 bg-white py-20 dark:border-neutral-800 dark:bg-neutral-950 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 md:px-12 lg:px-8">
        <SectionHeading title={contact.heading} intro={contact.intro} />
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <form
            onSubmit={onSubmit}
            className="max-w-xl space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none ring-neutral-400/30 transition-shadow focus:border-neutral-400 focus:ring-2 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none ring-neutral-400/30 transition-shadow focus:border-neutral-400 focus:ring-2 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none ring-neutral-400/30 transition-shadow focus:border-neutral-400 focus:ring-2 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-500"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 dark:focus-visible:outline-neutral-100"
            >
              Send via email
            </button>
          </form>
          <aside className="space-y-4 border-t border-neutral-200 pt-8 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-400 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-medium text-neutral-900 dark:text-neutral-100">Elsewhere</p>
            <ul className="space-y-3">
              {contact.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-neutral-700 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-100"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

import { useEffect } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { GitHubRepos } from '@/components/sections/GitHubRepos'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { PersonJsonLd } from '@/components/seo/PersonJsonLd'
import { site } from '@/content/site'

export default function App() {
  useEffect(() => {
    document.title = `${site.name} - ${site.title}`
  }, [])

  return (
    <div className="min-h-svh bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
      <PersonJsonLd />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <GitHubRepos />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

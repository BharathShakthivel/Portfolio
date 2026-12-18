import { useContext, useState } from 'react'
import { ThemeContext } from './context/theme-context'
import { PersonJsonLd } from './components/seo/PersonJsonLd'
import {
  about,
  contact,
  experience,
  navLinks,
  projects,
  site,
} from './content/site'
import Geometry from './Geometry'

const studies = [
  {
    id: 3,
    category: 'Machine learning',
    name: 'Physical inactivity in Ireland',
    summary:
      'Can survey responses help identify adults who fall short of physical activity guidelines?',
    method:
      'I excluded questions that reveal the target, then compared logistic regression, random forests, XGBoost and a neural network. I used SHAP to examine which features influenced the predictions and checked performance across demographic groups.',
    steps: ['Healthy Ireland Survey', 'Classification', 'SHAP analysis'],
  },
  {
    id: 4,
    category: 'Data engineering',
    name: 'Retail sales warehouse',
    summary:
      'How do you trace a sale from an order line to a store, a product and a customer?',
    method:
      'I used SSIS to resolve dimension keys, remove duplicate rows and calculate sales amounts. I modelled the same relationships in Neo4j to compare how SQL joins and graph traversals answer sales questions.',
    steps: ['SSIS', 'SQL Server', 'Tableau'],
  },
  {
    id: 2,
    category: 'Business intelligence',
    name: 'Airline passenger satisfaction',
    summary:
      'Which dashboard makes it easier to explore more than 120,000 passenger records?',
    method:
      'I built comparable dashboards in Power BI and Tableau. I compared the way filters, calculated fields and parameters let an analyst move from overall satisfaction to the experience of a specific passenger group.',
    steps: ['Passenger data', 'Power BI & Tableau', 'Comparison'],
  },
]

const roles = [
  'Tested servers, drives and networking equipment for repair, reuse or recycling. Tracked assets through secure reverse logistics in Dublin.',
  'Labelled and reviewed live sports data for Prime Video. Worked with quality analysts to resolve ambiguous events and keep annotations consistent.',
  'Managed production planning, suppliers and customer deliveries. Redesigned carton layouts to reduce wasted material.',
  'Provided individual support to older adults and people with disabilities in Dublin.',
]

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: '-0.1em' }}
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M3 13L13 3M4 3h9v9" />
    </svg>
  )
}

function Graphic({ id }: { id: number }) {
  return (
    <svg
      className={'art a' + id}
      viewBox="0 0 340 190"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      {id === 3
        ? Array.from({ length: 36 }, (_, i) => (
            <path
              key={i}
              d={`M-10 ${90 + i * 3} C65 ${155 + i} 85 ${-68 + 5 * i} 168 ${65 + i * 2} S260 ${125 - i * 4} 355 ${30 + i * 3}`}
            />
          ))
        : id === 4
          ? Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={`translate(170,${54 + i * 7.5})`}
                d="M-94 0 0 -42 94 0 0 42Z"
                fill="var(--panel)"
              />
            ))
          : Array.from({ length: 25 }, (_, i) => (
              <rect
                key={i}
                x={34 + 11 * i}
                width="6"
                y={88 - 24 * Math.sin(i / 3) - i * 1.5}
                height={68 + 24 * Math.sin(i / 3) + i * 1.5}
                fill="currentColor"
                stroke="none"
              />
            ))}
    </svg>
  )
}

export default function App() {
  const theme = useContext(ThemeContext)
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <PersonJsonLd />
      <header
        id="top"
        onKeyDown={(e) => {
          if (e.key === 'Escape') setMenu(false)
        }}
      >
        <div className="wrap bar">
          <a className="logo" href="#top" aria-label="Bharath Shakthivel home">
            BS<span>.</span>
          </a>
          <nav className={menu ? 'visible' : ''} id="nav">
            {navLinks.map((n) => (
              <a key={n.id} href={'#' + n.id} onClick={() => setMenu(false)}>
                {n.label}
              </a>
            ))}
          </nav>
          <button
            className="theme"
            onClick={theme?.toggleTheme}
            aria-label="Toggle dark mode"
            aria-pressed={theme?.theme === 'dark'}
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              {theme?.theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3" />
                </>
              ) : (
                <path d="M21 14A9 9 0 0 1 10 3a9.1 9.1 0 1 0 11 11Z" />
              )}
            </svg>
          </button>
          <a className="pill small" href={contact.social[1].href}>
            GitHub <Arrow />
          </a>
          <button
            className="mobile"
            aria-controls="nav"
            aria-expanded={menu}
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            {menu ? '×' : '☰'}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section className="hero">
          <div>
            <div className="status mono">
              <i />
              Available for work
            </div>
            <h1>
              Bharath
              <br />
              Shakthivel<span>.</span>
            </h1>
            <h2>
              Software Engineer <span>/</span> AI &amp; Data
            </h2>
            <p>
              I build machine learning models and data pipelines with Python and
              SQL. My projects range from public health research to retail
              analytics.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                View work <b>↓</b>
              </a>
              <a className="link" href="#contact">
                Get in touch <Arrow />
              </a>
            </div>
          </div>
          <Geometry />
        </section>
        <section id="projects">
          <div className="row">
            <h2>
              Selected work<span>.</span>
            </h2>
            <a className="link" href={contact.social[1].href}>
              GitHub <Arrow />
            </a>
          </div>
          <div className="cards">
            {studies.map(({ id, name, category, summary, method, steps }) => (
              <article key={id}>
                <Graphic id={id} />
                <div className="mono">{category}</div>
                <h3>{name}</h3>
                <p>{summary}</p>
                <button
                  className="link"
                  aria-expanded={open === id}
                  aria-controls={'study' + id}
                  onClick={() => setOpen(open === id ? null : id)}
                >
                  {open === id ? 'Close details −' : 'View project +'}
                </button>
                <div hidden={open !== id} id={'study' + id}>
                  <p>{method}</p>
                  <p className="flow">{steps.join(' → ')}</p>
                  <a className="link" href={projects.items[id].githubUrl}>
                    Source on GitHub <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="more">
            {[5, 1, 0].map((i) => (
              <a key={i} href={projects.items[i].githubUrl}>
                {projects.items[i].title} <Arrow />
              </a>
            ))}
          </div>
        </section>
        <section className="split" id="experience">
          <h2>
            Experience<span>.</span>
          </h2>
          <div>
            {[0, 3, 1, 2].map((i) => {
              const role = experience.roles[i]
              return (
                <div className="job" key={i}>
                  <div className="mono">{role.period}</div>
                  <h3>{role.company}</h3>
                  <strong>{role.title}</strong>
                  <p>{roles[i]}</p>
                </div>
              )
            })}
          </div>
        </section>
        <section className="split" id="about">
          <h2>
            About me<span>.</span>
          </h2>
          <div>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <h3>Education</h3>
            <p>
              MSc Data Analytics · Dublin Business School, 2026
              <br />
              BE Automobile Engineering · SRM Easwari Engineering College, 2020
            </p>
            <h3>Tools I use</h3>
            <p>
              Python, SQL, TypeScript, React, pandas, scikit-learn, XGBoost,
              AWS, SQL Server, SSIS, Power BI and Tableau.
            </p>
          </div>
        </section>
        <section id="contact">
          <h2>
            Get in touch<span>.</span>
          </h2>
          <p>{contact.intro}</p>
          <a className="email" href={'mailto:' + contact.email}>
            {contact.email} <Arrow />
          </a>
          <div className="actions">
            {contact.social.map((s) => (
              <a key={s.label} href={s.href}>
                {s.label} <Arrow />
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap row">
        © {new Date().getFullYear()} {site.name}
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

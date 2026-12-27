import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Search } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { useDeferredValue, useMemo, useState } from 'react'
import { categoryLabels, projects, type Category } from '../../data/projects'
import { BrandIcon, Status } from '../ui'

type Filter = 'tous' | Category
const filters: Filter[] = ['tous', 'web', 'mobile', 'backend', 'autre']
// Projects that have their own scene above; the others link straight to GitHub.
const archived = new Set(['projet-iua'])

const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>('tous')
  const [query, setQuery] = useState('')
  const q = normalize(useDeferredValue(query).trim())

  const list = useMemo(
    () =>
      projects.filter(
        (p) =>
          (filter === 'tous' || p.categories.includes(filter)) &&
          (!q || normalize([p.name, p.tagline, p.platform, ...p.stack].join(' ')).includes(q)),
      ),
    [filter, q],
  )

  const count = (f: Filter) => (f === 'tous' ? projects.length : projects.filter((p) => p.categories.includes(f)).length)

  return (
    <section id="index-projets" aria-labelledby="index-title" className="bg-paper py-28 sm:py-36">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 id="index-title" className="display text-[clamp(2.2rem,1rem+4vw,4.5rem)]">
              Tous les projets
            </h3>
            <p className="mt-4 max-w-[48ch] text-slate">
              Mes {projects.length} projets, y compris mes premiers exercices. Cherchez par nom ou par technologie.
            </p>
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Rechercher un projet ou une technologie</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Flutter, PostgreSQL, Nexora…"
              className="h-12 w-full rounded-full bg-mist pr-4 pl-11 text-[0.95rem] outline-none ring-1 ring-transparent transition placeholder:text-slate focus:bg-paper focus:ring-ink"
            />
          </label>
        </div>

        <div role="group" aria-label="Filtrer par catégorie" className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`relative rounded-full px-4 py-2 text-[0.92rem] transition-colors ${filter === f ? 'text-paper' : 'text-graphite hover:bg-mist'}`}
            >
              {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }} />}
              <span className="relative">
                {f === 'tous' ? 'Tous' : categoryLabels[f]} <span className={filter === f ? 'text-white/55' : 'text-slate'}>{count(f)}</span>
              </span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {list.length} projet{list.length > 1 ? 's' : ''} affiché{list.length > 1 ? 's' : ''}
        </p>

        <ul className="mt-10 border-t border-line">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="group grid gap-x-8 gap-y-3 border-b border-line py-7 md:grid-cols-12 md:items-baseline"
              >
                <span className="text-sm text-slate tabular-nums md:col-span-1">{p.started}</span>
                <div className="md:col-span-5">
                  <a
                    href={archived.has(p.slug) ? p.repo : `#${p.slug}`}
                    {...(archived.has(p.slug) ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="headline text-2xl decoration-2 underline-offset-4 group-hover:underline"
                  >
                    {p.name}
                  </a>
                  <p className="mt-1.5 text-[0.95rem] text-slate">{p.tagline}</p>
                </div>
                <p className="text-[0.9rem] text-graphite md:col-span-3">{p.stack.slice(0, 4).join(', ')}</p>
                <div className="flex items-center justify-between gap-4 md:col-span-3">
                  <Status {...p.status} />
                  <span className="flex items-center gap-1">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.demoLabel ?? 'Démo'} : ${p.name}`} className="grid size-9 place-items-center rounded-full transition-colors hover:bg-mist">
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                    <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.repoLabel ?? 'Code source'} : ${p.name}, sur GitHub`} className="grid size-9 place-items-center rounded-full transition-colors hover:bg-mist">
                      <BrandIcon icon={siGithub} />
                    </a>
                  </span>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {list.length === 0 && (
          <div className="py-16 text-center">
            <p className="headline text-xl">Aucun projet ne correspond à « {query} ».</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setFilter('tous')
              }}
              className="mt-4 text-orange-deep underline underline-offset-4"
            >
              Afficher tous les projets
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

import { experiences } from '../data/experience'
import { profile } from '../data/profile'
import { Reveal } from './ui'

// Dates are the first commit of each repository (GitHub API).
const steps = [
  { date: 'Mars 2025', title: 'Premier site, à l’IUA', body: 'Un site vitrine de services informatiques avec ses formulaires, en HTML, CSS et JavaScript.', href: '#index-projets' },
  { date: 'Octobre 2025', title: 'Djassa', body: 'Une première boutique en une page, entièrement refaite en 3D en décembre 2026.', href: '#djassa' },
  { date: 'Décembre 2025', title: 'Memo', body: 'Premier projet PHP et MySQL avec plusieurs rôles et un circuit de validation.', href: '#memo' },
  { date: 'Avril 2026', title: 'Nexora', body: 'Paiement en séquestre, Docker et mise en ligne automatisée.', href: '#nexora' },
  { date: 'Juillet 2026', title: 'Mes Dépenses et Weather App', body: 'Applications mobiles Flutter : stockage local, graphiques, cartes et géolocalisation.', href: '#mes-depenses' },
  { date: 'Novembre 2026', title: 'QuizArena, Halo et UniBus', body: 'Un quiz en temps réel, une application Windows reliée à Flutter par un pont en C#, et le backend d’un projet d’équipe.', href: '#quiz-arena' },
  { date: 'Décembre 2026', title: 'Jarvis', body: 'Une interface de bureau séparée de son moteur par un protocole WebSocket documenté et testé.', href: '#jarvis' },
] as const

export function Journey() {
  return (
    <section id="parcours" aria-labelledby="journey-title" className="bg-paper py-28 sm:py-40">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 id="journey-title" className="display text-[clamp(2.4rem,1rem+4vw,5rem)]">
                Parcours
              </h2>
              <div className="mt-10 rounded-3xl bg-ink p-7 text-paper">
                <h3 className="text-sm text-white/55">Formation</h3>
                <ul className="mt-4 space-y-5">
                  {profile.diplomas.map((d) => (
                    <li key={d.title}>
                      <p className="headline text-xl">{d.title}</p>
                      <p className="mt-1 text-white/70">{d.school}</p>
                      <p className="text-sm text-white/45">{d.period}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm text-white/55">Langues</h3>
                <ul className="mt-2 space-y-1">
                  {profile.languages.map((l) => (
                    <li key={l.name}>
                      {l.name} <span className="text-white/45">{l.level.toLowerCase()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <h3 className="headline text-3xl">Expériences</h3>
            <p className="mt-2 text-slate">Le code de ces deux projets est privé.</p>
          </Reveal>
          <ul className="mt-8 space-y-4">
            {experiences.map((e) => (
              <li key={e.title}>
                <Reveal className="rounded-3xl bg-mist p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p className="headline text-2xl">{e.title}</p>
                    <p className="text-sm text-slate tabular-nums">{e.period}</p>
                  </div>
                  <p className="mt-1 text-graphite">
                    {e.role}, {e.kind.toLowerCase()}
                  </p>
                  <p className="mt-4 max-w-[60ch] text-slate">{e.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.stack.map((t) => (
                      <li key={t} className="rounded-full bg-paper px-3 py-1 text-[0.85rem] text-graphite">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-20">
            <h3 className="headline text-3xl">Projets</h3>
            <p className="mt-2 text-slate">Dans l’ordre de leur premier commit sur GitHub.</p>
          </Reveal>
          <ol className="relative mt-10">
            <span aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-line" />
            {steps.map((s) => (
              <li key={s.date} className="relative pb-12 pl-10 last:pb-0">
                <span aria-hidden className="absolute top-[0.45rem] left-0 size-[11px] rounded-full border-2 border-ink bg-paper" />
                <Reveal>
                  <p className="text-sm text-slate">{s.date}</p>
                  <a href={s.href} className="headline mt-1 inline-block text-2xl underline-offset-4 hover:underline">
                    {s.title}
                  </a>
                  <p className="mt-2 max-w-[52ch] text-slate">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

import { skillGroups } from '../data/skills'
import { BrandIcon, Reveal } from './ui'

export function Skills() {
  return (
    <section id="competences" aria-labelledby="skills-title" className="bg-mist py-28 sm:py-40">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2 id="skills-title" className="display text-[clamp(2.4rem,1rem+5vw,6rem)]">
              Les outils avec lesquels je construis.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-slate">
              Pas de pourcentages. Une technologie est marquée en noir quand je l’ai utilisée dans un projet, dont le nom est indiqué. Les autres
              sont celles que je connais sans les avoir encore mises en œuvre dans un projet présenté ici.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.title} className="bg-paper p-7 sm:p-8">
              <h3 className="headline text-xl">{g.title}</h3>
              <ul className="mt-6 space-y-5">
                {g.skills.map((s) => {
                  const used = s.usedIn.length > 0
                  return (
                    <li key={s.name} className="group flex gap-3.5">
                      <span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl ${used ? 'bg-ink text-paper' : 'bg-mist text-ash'}`}>
                        {s.icon ? <BrandIcon icon={s.icon} className="size-[18px]" /> : <span className="text-[11px] font-semibold">API</span>}
                      </span>
                      <span>
                        <span className={`block font-medium ${used ? 'text-ink' : 'text-slate'}`}>{s.name}</span>
                        <span className="block text-sm text-slate">{used ? s.usedIn.join(', ') : 'Pas encore dans un projet présenté ici'}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

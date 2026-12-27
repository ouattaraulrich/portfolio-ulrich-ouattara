import { ArrowLeft, Download } from 'lucide-react'
import { experiences } from '../data/experience'
import { contact, profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'

const featured = projects.filter((p) => p.status.tone !== 'archive')
const used = skillGroups.flatMap((g) => g.skills.filter((s) => s.usedIn.length).map((s) => s.name))
const learning = skillGroups.flatMap((g) => g.skills.filter((s) => !s.usedIn.length).map((s) => s.name))
const strip = (url: string) => url.replace(/^https?:\/\//, '')

export function CV() {
  return (
    <div className="min-h-screen bg-mist py-10 print:bg-white print:py-0">
      <style>{'@page { size: A4; margin: 14mm; }'}</style>
      <div className="mx-auto mb-6 flex max-w-[210mm] items-center justify-between px-4 print:hidden">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-slate hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden />
          Retour au portfolio
        </a>
        <button type="button" onClick={() => window.print()} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper hover:bg-graphite">
          <Download className="size-4" aria-hidden />
          Enregistrer en PDF
        </button>
      </div>

      <main className="mx-auto max-w-[210mm] bg-paper p-[14mm] text-[10.5pt] leading-snug shadow-sm print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b border-ink pb-5">
          <h1 className="display text-[30pt]">{profile.name}</h1>
          <p className="mt-1 text-[13pt]">{profile.role}</p>
          <p className="mt-2 text-slate">
            {profile.location}
            {', '}
            <a href={profile.github}>{strip(profile.github)}</a>
            {contact.email && <>, {contact.email}</>}
          </p>
        </header>

        <section className="mt-5">
          <h2 className="headline text-[12pt]">Objectif</h2>
          <p className="mt-1">{profile.goal} {profile.seeking}</p>
        </section>

        <section className="mt-5">
          <h2 className="headline text-[12pt]">Formation</h2>
          {profile.diplomas.map((d) => (
            <p key={d.title} className="mt-1">
              <strong className="font-semibold">{d.title}</strong>, {d.school} <span className="text-slate">({d.period.toLowerCase()})</span>
            </p>
          ))}
        </section>

        <section className="mt-5">
          <h2 className="headline text-[12pt]">Expériences</h2>
          <ul className="mt-2 space-y-3">
            {experiences.map((e) => (
              <li key={e.title} className="break-inside-avoid">
                <p>
                  <strong className="font-semibold">{e.title}</strong>
                  <span className="text-slate">
                    {' '}
                    ({e.kind.toLowerCase()}, {e.period}). {e.role}.
                  </span>
                </p>
                <p>{e.summary}</p>
                <p className="text-slate">{e.stack.join(', ')}.</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5">
          <h2 className="headline text-[12pt]">Projets</h2>
          <ul className="mt-2 space-y-3">
            {featured.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <p>
                  <strong className="font-semibold">{p.name}</strong>
                  <span className="text-slate">
                    {' '}
                    ({p.platform.toLowerCase()}, {p.started}). {p.role ? `${p.role}. ` : ''}{p.status.label}.
                  </span>
                </p>
                <p>{p.tagline}</p>
                <p className="text-slate">
                  {p.stack.join(', ')}. {strip(p.demo ?? p.repo)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 break-inside-avoid">
          <h2 className="headline text-[12pt]">Compétences</h2>
          <p className="mt-1">
            <span className="text-slate">Utilisées dans mes projets : </span>
            {used.join(', ')}.
          </p>
          <p className="mt-1">
            <span className="text-slate">Autres compétences : </span>
            {learning.join(', ')}.
          </p>
          <p className="mt-1">
            <span className="text-slate">Langues : </span>
            {profile.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(', ')}.
          </p>
        </section>
      </main>
    </div>
  )
}

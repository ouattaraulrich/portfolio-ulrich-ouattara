import { ArrowUpRight } from 'lucide-react'
import { siGithub } from 'simple-icons'
import type { Project } from '../../data/projects'
import { BrandIcon, Button, Status } from '../ui'

/** The facts block shared by every featured project: problem, features, stack, status, links. */
export function ProjectDetails({ project, on }: { project: Project; on: 'light' | 'dark' }) {
  const muted = on === 'dark' ? 'text-white/55' : 'text-slate'
  const rule = on === 'dark' ? 'border-white/12' : 'border-line'
  const chip = on === 'dark' ? 'bg-white/8 text-white/80' : 'bg-black/[0.05] text-graphite'

  return (
    <div className={`grid gap-x-12 gap-y-10 border-t pt-10 lg:grid-cols-12 ${rule}`}>
      <div className="lg:col-span-4">
        <h4 className={`text-sm ${muted}`}>Le problème</h4>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-pretty">{project.problem}</p>
        <dl className="mt-8 space-y-4 text-[0.95rem]">
          <div>
            <dt className={`text-sm ${muted}`}>Statut</dt>
            <dd className="mt-1">
              <Status {...project.status} />
            </dd>
          </div>
          {project.role && (
            <div>
              <dt className={`text-sm ${muted}`}>Mon rôle</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
          )}
          <div>
            <dt className={`text-sm ${muted}`}>Activité</dt>
            <dd className="mt-1">
              Commencé en {project.started}, dernier envoi en {project.lastPush}
            </dd>
          </div>
        </dl>
      </div>

      <div className="lg:col-span-5">
        <h4 className={`text-sm ${muted}`}>Ce qu’il fait</h4>
        <ul className="mt-3 space-y-3">
          {project.features.map((f) => (
            <li key={f} className="flex gap-3 text-[0.98rem] leading-relaxed">
              <span aria-hidden className={`mt-[0.6em] size-1 shrink-0 rounded-full ${on === 'dark' ? 'bg-white/50' : 'bg-black/40'}`} />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-3">
        <h4 className={`text-sm ${muted}`}>Technologies</h4>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className={`rounded-full px-3 py-1 text-[0.85rem] ${chip}`}>
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.demo && (
            <Button href={project.demo} target="_blank" rel="noreferrer" on={on} className="h-11 px-5">
              {project.demoLabel ?? 'Ouvrir la démo'}
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          )}
          <Button href={project.repo} target="_blank" rel="noreferrer" on={on} variant={project.demo ? 'ghost' : 'solid'} className="h-11 px-5">
            <BrandIcon icon={siGithub} />
            {project.repoLabel ?? 'Code source'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function SceneTitle({ project, on }: { project: Project; on: 'light' | 'dark' }) {
  return (
    <header>
      <p className={`text-[0.95rem] ${on === 'dark' ? 'text-white/55' : 'text-slate'}`}>{project.platform}</p>
      <h3 className="display mt-3 text-[clamp(3rem,1.4rem+7vw,8.5rem)]">{project.name}</h3>
      <p className="lede mt-5 max-w-[30ch]">{project.tagline}</p>
    </header>
  )
}

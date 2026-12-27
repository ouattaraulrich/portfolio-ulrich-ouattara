import { siGithub } from 'simple-icons'
import { nav, profile } from '../data/profile'
import { BrandIcon } from './ui'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white/55">
      <div className="shell flex flex-col gap-8 py-12 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {profile.name}. {profile.location}.
        </p>
        <nav aria-label="Navigation secondaire">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition-colors hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                CV
              </a>
            </li>
          </ul>
        </nav>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Mon profil GitHub" className="inline-flex items-center gap-2 transition-colors hover:text-white">
          <BrandIcon icon={siGithub} className="size-5" />
          GitHub
        </a>
      </div>
    </footer>
  )
}

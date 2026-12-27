import portrait from '../assets/portrait.webp'
import { profile } from '../data/profile'
import { Reveal } from './ui'

const domains = [
  {
    name: 'Interfaces utilisateur',
    proof: 'Des écrans React animés avec Framer Motion pour QuizArena, une boutique en 3D et une île animée pour Windows.',
    links: [['QuizArena', '#quiz-arena'], ['Djassa', '#djassa'], ['Halo', '#halo']],
  },
  {
    name: 'Applications mobiles',
    proof: 'Deux applications Flutter complètes : gestion de budget hors ligne et météo avec radar de pluie.',
    links: [['Mes Dépenses', '#mes-depenses'], ['Weather App', '#meteo']],
  },
  {
    name: 'APIs et backend',
    proof: 'Une API NestJS qui diffuse la position des bus en direct, et un paiement en séquestre où chaque mouvement d’argent est tracé.',
    links: [['UniBus', '#unibus'], ['Nexora', '#nexora']],
  },
  {
    name: 'Bases de données',
    proof: 'Sécurité au niveau des lignes, fonctions et triggers PostgreSQL, et des migrations MySQL que l’on peut relancer sans perte.',
    links: [['QuizArena', '#quiz-arena'], ['Nexora', '#nexora']],
  },
  {
    name: 'Architecture logicielle',
    proof: 'Une interface séparée de son moteur par un contrat d’événements documenté, testable avec un backend factice.',
    links: [['Jarvis', '#jarvis']],
  },
] as const

export function About() {
  return (
    <section id="a-propos" aria-labelledby="about-title" className="bg-paper py-28 sm:py-40">
      <div className="shell">
        <Reveal>
          <h2 id="about-title" className="display max-w-[18ch] text-[clamp(2.4rem,1rem+5vw,6rem)]">
            Du schéma de base de données jusqu’au dernier pixel.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5 md:col-start-1">
            <img
              src={portrait}
              alt={`Portrait de ${profile.name}`}
              width={326}
              height={435}
              loading="lazy"
              decoding="async"
              className="w-40 rounded-[1.75rem] bg-mist object-cover sm:w-48"
            />
            <p className="lede mt-8 text-slate">
              Je suis {profile.name}, étudiant en Licence 3 de Génie Informatique à l’{profile.education.school}, à Abidjan.
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-mist px-4 py-2 text-[0.95rem] text-graphite">
              <span aria-hidden className="size-2 rounded-full bg-lagoon" />
              Disponible pour un stage
            </p>
          </Reveal>
          <Reveal className="space-y-5 text-[1.0625rem] leading-relaxed text-graphite md:col-span-6 md:col-start-7" delay={0.1}>
            <p>
              Je développe pour le web, le mobile et le bureau. Ce qui m’intéresse, c’est le produit entier : la façon dont les données sont rangées, les
              règles qui les protègent, et l’écran qui les rend simples à utiliser.
            </p>
            <p>
              Dans mes projets, je place la logique sensible côté serveur, je documente ce que je construis et je garde les données des utilisateurs chez
              eux quand c’est possible.
            </p>
            <p>Mon objectif : {profile.goal.charAt(0).toLowerCase() + profile.goal.slice(1)}</p>
            <p>{profile.seeking}</p>
          </Reveal>
        </div>

        <ul className="mt-24 border-t border-line">
          {domains.map((d) => (
            <li key={d.name} className="border-b border-line">
              <Reveal className="grid gap-3 py-8 md:grid-cols-12 md:gap-10 md:py-10">
                <h3 className="headline text-2xl md:col-span-4 md:text-[1.75rem]">{d.name}</h3>
                <p className="max-w-[46ch] text-slate md:col-span-5">{d.proof}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1 md:col-span-3 md:justify-end">
                  {d.links.map(([label, href]) => (
                    <a key={label} href={href} className="text-[0.95rem] font-medium text-orange-deep underline-offset-4 hover:underline">
                      {label}
                    </a>
                  ))}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

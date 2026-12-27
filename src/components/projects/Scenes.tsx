import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'
import depensesAccueil from '../../assets/projects/depenses-accueil.webp'
import depensesAjout from '../../assets/projects/depenses-ajout.webp'
import depensesStats from '../../assets/projects/depenses-stats.webp'
import djassaShot from '../../assets/projects/djassa.webp'
import meteoCarte from '../../assets/projects/meteo-carte.webp'
import meteoSombre from '../../assets/projects/meteo-sombre.webp'
import nexoraShot from '../../assets/projects/nexora.webp'
import quizShot from '../../assets/projects/quiz-arena.webp'
import { bySlug } from '../../data/projects'
import { BrowserFrame, PhoneFrame, Reveal } from '../ui'
import { DynamicIslandDemo, JarvisDemo } from './DesktopDemos'
import { ProjectDetails, SceneTitle } from './ProjectDetails'

/** Moves its child against the scroll, by `distance` px over the time it crosses the viewport. */
function Parallax({ children, distance = 80, className = '' }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance])
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

export function QuizArenaScene() {
  const p = bySlug('quiz-arena')
  return (
    <article id={p.slug} aria-label={p.name} className="overflow-hidden bg-ink py-28 text-paper sm:py-40">
      <div className="shell">
        <Reveal>
          <SceneTitle project={p} on="dark" />
        </Reveal>
        <Parallax className="mt-16 sm:mt-24 lg:-mr-[8vw] lg:ml-[10%]">
          <BrowserFrame src={quizShot} width={1800} height={750} url="quiz-arena-olive.vercel.app" alt="Page d’accueil de QuizArena : rejoindre un quiz avec un lien ou un identifiant" />
        </Parallax>
        <div className="mt-20 sm:mt-28">
          <ProjectDetails project={p} on="dark" />
        </div>
      </div>
    </article>
  )
}

const orderSteps = [
  ['En attente', 'Le client paie, le montant est bloqué en séquestre.'],
  ['En cours', 'Le prestataire accepte et réalise la mission.'],
  ['Terminée', 'Le montant bloqué est versé au prestataire, le client laisse un avis.'],
  ['Annulée', 'Remboursement automatique si la commande était payée.'],
] as const

export function NexoraScene() {
  const p = bySlug('nexora')
  return (
    <article id={p.slug} aria-label={p.name} className="overflow-hidden bg-paper py-28 sm:py-40">
      <div className="shell">
        <div className="grid items-end gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SceneTitle project={p} on="light" />
          </Reveal>
          <Parallax distance={50} className="lg:col-span-7 lg:-mr-[6vw]">
            <BrowserFrame src={nexoraShot} width={1600} height={900} url="nexora-ci.onrender.com" alt="Page d’accueil de Nexora : recherche d’un prestataire et exemple de commande payée en séquestre" />
          </Parallax>
        </div>

        <Reveal className="mt-24">
          <h4 className="headline text-2xl">Le cycle d’une commande</h4>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-4">
            {orderSteps.map(([title, body], i) => (
              <li key={title} className="bg-mist p-6">
                <span className="text-sm text-slate tabular-nums">Statut {i}</span>
                <p className="headline mt-2 text-xl">{title}</p>
                <p className="mt-2 text-[0.95rem] text-slate">{body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-20">
          <ProjectDetails project={p} on="light" />
        </div>
      </div>
    </article>
  )
}

const tripSteps = [
  ['Le chauffeur démarre', 'Son téléphone envoie la position du bus pendant tout le trajet.'],
  ['Le serveur vérifie et diffuse', 'L’API contrôle le trajet et la session, puis transmet la position en direct.'],
  ['L’étudiant est prévenu', 'Il suit le bus sur la carte et reçoit une alerte quand il approche.'],
] as const

export function UniBusScene() {
  const p = bySlug('unibus')
  return (
    <article id={p.slug} aria-label={p.name} className="bg-mist py-28 sm:py-40">
      <div className="shell">
        <Reveal>
          <SceneTitle project={p} on="light" />
        </Reveal>
        <Reveal className="mt-20">
          <h4 className="headline text-2xl">Le trajet d’une position</h4>
          <ol className="mt-8 grid gap-10 md:grid-cols-3">
            {tripSteps.map(([title, body]) => (
              <li key={title} className="border-t-2 border-ink pt-6">
                <p className="headline text-2xl">{title}</p>
                <p className="mt-3 text-slate">{body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="mt-20">
          <ProjectDetails project={p} on="light" />
        </div>
      </div>
    </article>
  )
}

export function MobileScene() {
  const dep = bySlug('mes-depenses')
  const meteo = bySlug('meteo')
  return (
    <section aria-labelledby="mobile-title" className="overflow-hidden bg-graphite text-paper">
      <div className="shell pt-28 sm:pt-40">
        <Reveal>
          <h3 id="mobile-title" className="display max-w-[16ch] text-[clamp(2.4rem,1rem+5vw,6rem)]">
            Dans la poche, avec Flutter.
          </h3>
        </Reveal>
      </div>

      <article id={dep.slug} aria-label={dep.name} className="shell py-24 sm:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SceneTitle project={dep} on="dark" />
          </Reveal>
          <div className="relative flex justify-center gap-4 sm:gap-6 lg:col-span-7">
            <Parallax distance={40} className="mt-16 w-[30%] max-w-[230px]">
              <PhoneFrame src={depensesStats} alt="Écran Analyses : répartition par catégorie et évolution sur 6 mois" />
            </Parallax>
            <Parallax distance={10} className="w-[34%] max-w-[260px]">
              <PhoneFrame src={depensesAccueil} alt="Écran d’accueil : dépenses du mois et jauge de budget" />
            </Parallax>
            <Parallax distance={60} className="mt-24 w-[30%] max-w-[230px]">
              <PhoneFrame src={depensesAjout} alt="Écran d’ajout d’une dépense avec pavé numérique" />
            </Parallax>
          </div>
        </div>
        <div className="mt-20">
          <ProjectDetails project={dep} on="dark" />
        </div>
      </article>

      <article id={meteo.slug} aria-label={meteo.name} className="bg-ink py-24 sm:py-32">
        <div className="shell">
          <div className="grid items-center gap-16 lg:grid-cols-12">
            <div className="order-2 flex justify-center gap-5 sm:gap-8 lg:order-1 lg:col-span-6">
              <Parallax distance={30} className="w-[42%] max-w-[260px]">
                <PhoneFrame src={meteoSombre} alt="Météo à Abidjan : température, vent, humidité et prévisions sur 5 jours" />
              </Parallax>
              <Parallax distance={70} className="mt-20 w-[42%] max-w-[260px]">
                <PhoneFrame src={meteoCarte} alt="Carte météo centrée sur Abidjan avec la couche radar de précipitations" />
              </Parallax>
            </div>
            <Reveal className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
              <SceneTitle project={meteo} on="dark" />
            </Reveal>
          </div>
          <div className="mt-20">
            <ProjectDetails project={meteo} on="dark" />
          </div>
        </div>
      </article>
    </section>
  )
}

export function DesktopScene() {
  const island = bySlug('halo')
  const jarvis = bySlug('jarvis')
  return (
    <section aria-labelledby="desktop-title" className="bg-ink text-paper">
      <div className="shell pt-28 sm:pt-40">
        <Reveal>
          <h3 id="desktop-title" className="display max-w-[18ch] text-[clamp(2.4rem,1rem+5vw,6rem)]">
            Expériences sur le bureau Windows.
          </h3>
          <p className="lede mt-6 max-w-[40ch] text-white/55">
            Deux applications Flutter de bureau. Les aperçus ci-dessous sont des reconstitutions interactives, faites d’après leur code source.
          </p>
        </Reveal>
      </div>

      <article id={island.slug} aria-label={island.name} className="shell py-24 sm:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SceneTitle project={island} on="dark" />
          </Reveal>
          <Reveal delay={0.1}>
            <DynamicIslandDemo />
          </Reveal>
        </div>
        <div className="mt-20">
          <ProjectDetails project={island} on="dark" />
        </div>
      </article>

      <article id={jarvis.slug} aria-label={jarvis.name} className="border-t border-white/10">
        <div className="shell py-24 sm:py-32">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal className="lg:order-2">
              <SceneTitle project={jarvis} on="dark" />
            </Reveal>
            <Reveal delay={0.1} className="lg:order-1">
              <JarvisDemo />
            </Reveal>
          </div>
          <div className="mt-20">
            <ProjectDetails project={jarvis} on="dark" />
          </div>
        </div>
      </article>
    </section>
  )
}

export function DjassaScene() {
  const p = bySlug('djassa')
  return (
    <article id={p.slug} aria-label={p.name} className="overflow-hidden bg-paper py-28 sm:py-40">
      <div className="shell">
        <div className="grid items-end gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SceneTitle project={p} on="light" />
          </Reveal>
          <Parallax distance={50} className="lg:col-span-7 lg:-mr-[6vw]">
            <BrowserFrame src={djassaShot} width={1600} height={900} url="djassa-nu.vercel.app" alt="Page d’accueil de Djassa : un sac rouge en 3D devant le nom de la boutique" />
          </Parallax>
        </div>
        <div className="mt-20">
          <ProjectDetails project={p} on="light" />
        </div>
      </div>
    </article>
  )
}

const memoSteps = [
  ['Vous déposez votre mémoire', 'Le PDF, un résumé, votre filière et le nom de votre encadrant.'],
  ['Un enseignant le relit', 'Il le valide, ou le renvoie avec un commentaire qui explique quoi corriger.'],
  ['Il rejoint le catalogue', 'Le mémoire reçoit une cote et une citation prête à copier. Tout le monde peut le lire.'],
] as const

export function MemoScene() {
  const p = bySlug('memo')
  return (
    <article id={p.slug} aria-label={p.name} className="bg-mist py-28 sm:py-40">
      <div className="shell">
        <Reveal>
          <SceneTitle project={p} on="light" />
        </Reveal>
        <Reveal className="mt-20">
          <h4 className="text-sm text-slate">Du dépôt à la publication, tel que l’explique la page d’accueil de Memo</h4>
          <ol className="mt-6 grid gap-10 md:grid-cols-3">
            {memoSteps.map(([title, body], i) => (
              <li key={title} className="border-t-2 border-ink pt-6">
                <span className="display text-6xl tabular-nums text-black/15">{i + 1}</span>
                <p className="headline mt-4 text-2xl">{title}</p>
                <p className="mt-3 text-slate">{body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="mt-20">
          <ProjectDetails project={p} on="light" />
        </div>
      </div>
    </article>
  )
}

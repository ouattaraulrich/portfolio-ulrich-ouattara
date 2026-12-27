import { Reveal } from '../ui'
import { ProjectIndex } from './ProjectIndex'
import { DesktopScene, DjassaScene, MemoScene, MobileScene, NexoraScene, QuizArenaScene, UniBusScene } from './Scenes'

export function Projects() {
  return (
    <section id="projets" aria-labelledby="projects-title">
      <div className="bg-mist py-28 sm:py-36">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 id="projects-title" className="display text-[clamp(2.6rem,1rem+6vw,7rem)]">
              Des projets réels, du web au bureau.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.1}>
            <p className="text-slate">
              Les fonctionnalités décrites sont celles que l’on trouve dans le code et la documentation. Le code est public, sauf celui de l’application Halo.
            </p>
            <a href="#index-projets" className="mt-4 inline-block font-medium text-orange-deep underline-offset-4 hover:underline">
              Voir la liste complète et filtrer
            </a>
          </Reveal>
        </div>
      </div>
      <QuizArenaScene />
      <NexoraScene />
      <UniBusScene />
      <MobileScene />
      <DesktopScene />
      <DjassaScene />
      <MemoScene />
      <ProjectIndex />
    </section>
  )
}

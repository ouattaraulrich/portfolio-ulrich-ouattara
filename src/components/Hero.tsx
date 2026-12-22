import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { Island } from './Island'
import { Button } from './ui'

const headline = 'Je conçois des expériences numériques qui donnent vie aux idées.'
const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // As the page scrolls, the hero recedes: content drifts up and dims.
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0])

  return (
    <section ref={ref} id="accueil" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-paper">
      <motion.div style={{ y, opacity }} className="shell flex min-h-[100svh] flex-col pt-28 pb-10 sm:pt-32">
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.1 }}>
          <Island />
        </motion.div>

        <div className="mt-auto pt-16">
          <h1 id="hero-title" className="display max-w-[17ch] text-[clamp(2.75rem,0.6rem+6.4vw,8rem)]">
            {headline.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                <motion.span
                  className="inline-block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.25 + i * 0.055 }}
                >
                  {word}
                  {'\u00a0'}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-10 grid gap-8 border-t border-white/12 pt-8 md:grid-cols-[1fr_auto] md:items-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.95 }}
          >
            <p className="lede max-w-[34rem] text-white/65">
              {profile.role}, passionné par la technologie, l’ingénierie logicielle et la création de produits numériques performants.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#projets">Découvrir mes projets</Button>
              <Button href="#contact" variant="ghost">
                Me contacter
              </Button>
            </div>
          </motion.div>

          <motion.p
            className="mt-10 text-sm text-white/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            {profile.location}. {profile.education.degree}, {profile.education.school}. Disponible pour un stage.
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}

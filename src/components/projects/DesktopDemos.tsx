import { AnimatePresence, motion } from 'motion/react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useState } from 'react'
import { Equalizer } from '../Island'
import { Orb, orbStates, type OrbState } from '../Orb'

// The real app derives its accent from the wallpaper's dominant colour; these three wallpapers show that behaviour.
const wallpapers = [
  { name: 'Lagune', bg: 'radial-gradient(120% 90% at 20% 100%, #0f5d4a 0%, #062a24 45%, #020807 100%)', accent: '#3ee0b0' },
  { name: 'Crépuscule', bg: 'radial-gradient(120% 90% at 80% 100%, #8a3b12 0%, #3a1606 45%, #0a0402 100%)', accent: '#ffa05c' },
  { name: 'Azur', bg: 'radial-gradient(120% 90% at 50% 100%, #1d3f8f 0%, #0b1a3d 45%, #03060f 100%)', accent: '#6fa8ff' },
] as const

const spring = { type: 'spring', stiffness: 300, damping: 30 } as const

export function DynamicIslandDemo() {
  const [open, setOpen] = useState(true)
  const [playing, setPlaying] = useState(true)
  const [wp, setWp] = useState(0)
  const { bg, accent } = wallpapers[wp]

  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10 transition-[background] duration-700" style={{ background: bg }}>
        <div className="absolute inset-x-0 top-4 flex justify-center">
          <motion.div layout transition={spring} style={{ borderRadius: open ? 28 : 999 }} className="overflow-hidden bg-black text-paper shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
            <AnimatePresence mode="popLayout" initial={false}>
              {open ? (
                <motion.div key="open" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-[min(78vw,340px)] p-4">
                  <div className="flex items-center gap-3">
                    <div className="size-12 shrink-0 rounded-xl" style={{ background: `linear-gradient(135deg, ${accent}, #000)` }} aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">Lecture en cours</p>
                      <p className="truncate text-xs text-white/50">Titre, artiste et pochette lus depuis Windows</p>
                    </div>
                    <Equalizer playing={playing} className="shrink-0" />
                  </div>
                  <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/15">
                    <motion.div className="h-full rounded-full" style={{ background: accent }} animate={{ width: playing ? '62%' : '38%' }} transition={{ duration: playing ? 12 : 0.4, ease: 'linear' }} />
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-6">
                    <span className="text-white/60" aria-hidden><SkipBack className="size-5" /></span>
                    <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause' : 'Lecture'} className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                      {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                    </button>
                    <span className="text-white/60" aria-hidden><SkipForward className="size-5" /></span>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-9 w-44 items-center justify-between px-3.5">
                  <span className="size-4 rounded-[5px]" style={{ background: accent }} aria-hidden />
                  <span style={{ color: accent }}>
                    <Equalizer playing={playing} />
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-black/40 backdrop-blur-md" aria-hidden />
      </div>

      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-white/55">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="rounded-full px-4 py-2 text-paper ring-1 ring-white/20 transition hover:ring-white/50"
        >
          {open ? 'Réduire la pilule' : 'Ouvrir la pilule'}
        </button>
        <span className="flex items-center gap-3">
          Fond d’écran
          {wallpapers.map((w, i) => (
            <button
              key={w.name}
              type="button"
              onClick={() => setWp(i)}
              aria-pressed={wp === i}
              aria-label={`Fond d’écran ${w.name}`}
              className={`size-6 rounded-full ring-2 transition ${wp === i ? 'ring-white' : 'ring-transparent hover:ring-white/40'}`}
              style={{ background: w.accent }}
            />
          ))}
        </span>
      </figcaption>
    </figure>
  )
}

const shown: OrbState[] = ['repos', 'ecoute', 'reflexion', 'execution', 'parole', 'confirmation', 'erreur']

export function JarvisDemo() {
  const [state, setState] = useState<OrbState>('repos')
  return (
    <figure>
      <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl bg-[#07070a] ring-1 ring-white/10">
        <Orb state={state} size={168} />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-white/[0.04] backdrop-blur-md" aria-hidden />
      </div>
      <figcaption className="mt-5">
        <p className="text-sm text-white/55" id="jarvis-states">
          États de l’orbe
        </p>
        <div role="radiogroup" aria-labelledby="jarvis-states" className="mt-3 flex flex-wrap gap-2">
          {shown.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={state === s}
              onClick={() => setState(s)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition ${state === s ? 'bg-paper text-ink' : 'text-white/70 ring-1 ring-white/15 hover:ring-white/40'}`}
            >
              {orbStates[s].label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  )
}

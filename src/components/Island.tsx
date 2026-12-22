import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Orb } from './Orb'

export function Equalizer({ playing = true, className = '' }: { playing?: boolean; className?: string }) {
  const reduce = useReducedMotion()
  const bars = [0.5, 1, 0.7, 0.9]
  return (
    <span aria-hidden className={`flex h-4 items-end gap-[3px] ${className}`}>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-current"
          style={{ height: `${h * 100}%` }}
          animate={playing && !reduce ? { scaleY: [h, 1, 0.35, 0.8, h] } : undefined}
          transition={{ repeat: Infinity, duration: 0.9 + i * 0.17, ease: 'easeInOut' }}
          initial={false}
        />
      ))}
    </span>
  )
}

interface Peek {
  key: string
  target: string
  leading: ReactNode
  title: string
  detail: string
}

// Each state of the island is one real project, with the platform it runs on.
const peeks: Peek[] = [
  {
    key: 'quiz',
    target: '#quiz-arena',
    leading: (
      <span className="relative flex size-2.5">
        <span className="absolute inset-0 animate-ping rounded-full bg-lagoon/70 motion-reduce:hidden" />
        <span className="relative size-2.5 rounded-full bg-lagoon" />
      </span>
    ),
    title: 'QuizArena',
    detail: 'En ligne',
  },
  {
    key: 'island',
    target: '#dynamic-island',
    leading: <Equalizer className="text-orange" />,
    title: 'WinIsland',
    detail: 'Windows',
  },
  {
    key: 'jarvis',
    target: '#jarvis',
    leading: <Orb size={20} state="ecoute" />,
    title: 'Jarvis',
    detail: 'Écoute…',
  },
  {
    key: 'depenses',
    target: '#mes-depenses',
    leading: (
      <svg viewBox="0 0 20 20" className="size-[18px] -rotate-90" aria-hidden>
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="#12b76a" strokeWidth="3" strokeDasharray="47.1" strokeDashoffset="14" strokeLinecap="round" />
      </svg>
    ),
    title: 'Mes Dépenses',
    detail: 'Flutter',
  },
  {
    key: 'nexora',
    target: '#nexora',
    leading: <span className="grid size-5 place-items-center rounded-md bg-white text-[11px] font-bold text-ink">N</span>,
    title: 'Nexora',
    detail: 'PHP 8.2',
  },
]

export function Island() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce) return
    const t = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % peeks.length)
    }, 3400)
    return () => window.clearInterval(t)
  }, [paused, reduce])

  const peek = peeks[i]

  return (
    <div className="flex origin-top flex-col items-center gap-3 lg:scale-[1.15]">
      <motion.a
        href={peek.target}
        layout
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label={`${peek.title}, ${peek.detail}. Voir le projet`}
        className="flex h-11 items-center gap-3 overflow-hidden rounded-full bg-black pr-5 pl-3.5 text-paper shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_20px_60px_-10px_rgba(0,0,0,0.8)]"
        style={{ borderRadius: 999 }}
        transition={{ layout: { type: 'spring', stiffness: 260, damping: 26 } }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={peek.key}
            className="flex items-center gap-3 whitespace-nowrap"
            initial={{ opacity: 0, filter: 'blur(6px)', y: 6 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            exit={{ opacity: 0, filter: 'blur(6px)', y: -6 }}
            transition={{ duration: 0.35 }}
          >
            <span className="grid size-5 place-items-center">{peek.leading}</span>
            <span className="text-[0.92rem] font-medium tracking-[-0.01em]">{peek.title}</span>
            <span className="text-[0.85rem] text-white/50">{peek.detail}</span>
          </motion.span>
        </AnimatePresence>
      </motion.a>

      <div className="flex gap-1.5" role="tablist" aria-label="Projets affichés dans la pilule">
        {peeks.map((p, n) => (
          <button
            key={p.key}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={p.title}
            onClick={() => setI(n)}
            className="grid size-5 place-items-center"
          >
            <span className={`h-1 rounded-full transition-all duration-500 ${n === i ? 'w-4 bg-white/80' : 'w-1 bg-white/25'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

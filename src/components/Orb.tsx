import { motion, useReducedMotion } from 'motion/react'

// States and colours as described in the jarvis_desktop README.
export const orbStates = {
  repos: { label: 'Repos', colors: ['#ff4fd8', '#3ee6ff', '#4f6bff', '#3dffa8'], scale: 0.86, speed: 14 },
  ecoute: { label: 'Écoute', colors: ['#ff4fd8', '#3ee6ff', '#4f6bff', '#3dffa8'], scale: 1.08, speed: 8 },
  reflexion: { label: 'Réflexion', colors: ['#5b5bff', '#9a5bff', '#3b82f6', '#7c3aed'], scale: 1, speed: 3 },
  execution: { label: 'Exécution', colors: ['#14e0c8', '#06b6d4', '#2dd4bf', '#0ea5e9'], scale: 1, speed: 3 },
  parole: { label: 'Parole', colors: ['#ff4fa3', '#ff2bd6', '#ff7ac6', '#e11d74'], scale: 1.04, speed: 6 },
  confirmation: { label: 'Confirmation', colors: ['#ff9f0a', '#ffb340', '#ff7a00', '#ffcc66'], scale: 1, speed: 9 },
  erreur: { label: 'Erreur', colors: ['#ff3b30', '#ff6b5e', '#c81e1e', '#ff453a'], scale: 0.96, speed: 12 },
} as const

export type OrbState = keyof typeof orbStates

export function Orb({ state = 'repos', size = 160 }: { state?: OrbState; size?: number }) {
  const s = orbStates[state]
  const reduce = useReducedMotion()
  const [a, b, c, d] = s.colors
  return (
    <motion.div
      aria-hidden
      className="relative rounded-full"
      style={{ width: size, height: size }}
      animate={{ scale: s.scale }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
    >
      {/* glass sphere */}
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#5b2a86_0%,#22113a_55%,#0b0614_100%)] ring-1 ring-white/15" />
      {/* light ribbons */}
      <motion.div
        className="absolute inset-[8%] rounded-full mix-blend-screen blur-[6px]"
        style={{ background: `conic-gradient(from 0deg, ${a}, transparent 25%, ${b}, transparent 50%, ${c}, transparent 75%, ${d}, ${a})` }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, ease: 'linear', duration: s.speed }}
      />
      <motion.div
        className="absolute inset-[18%] rounded-full opacity-80 mix-blend-screen blur-[10px]"
        style={{ background: `conic-gradient(from 180deg, ${c}, transparent 30%, ${a}, transparent 65%, ${b})` }}
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ repeat: Infinity, ease: 'linear', duration: s.speed * 1.4 }}
      />
      {/* white core */}
      <motion.div
        className="absolute inset-[34%] rounded-full bg-white blur-[8px]"
        animate={reduce ? undefined : { opacity: [0.75, 1, 0.75], scale: [0.92, 1.05, 0.92] }}
        transition={{ repeat: Infinity, duration: state === 'ecoute' || state === 'parole' ? 1.1 : 3.2, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.45),transparent_32%)]" />
    </motion.div>
  )
}

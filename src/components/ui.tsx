import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import type { SimpleIcon } from 'simple-icons'
import type { StatusTone } from '../data/projects'

type Tone = 'light' | 'dark'

interface ButtonProps extends Omit<HTMLMotionProps<'a'>, 'children'> {
  variant?: 'solid' | 'ghost'
  /** The background the button sits on. */
  on?: Tone
  children: ReactNode
}

export function Button({ variant = 'solid', on = 'dark', className = '', children, ...rest }: ButtonProps) {
  const solid = on === 'dark' ? 'bg-paper text-ink hover:bg-mist' : 'bg-ink text-paper hover:bg-graphite'
  const ghost =
    on === 'dark'
      ? 'text-paper ring-1 ring-inset ring-white/25 hover:ring-white/60'
      : 'text-ink ring-1 ring-inset ring-black/15 hover:ring-black/50'
  return (
    <motion.a
      whileTap={{ scale: 0.97 }}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-medium tracking-[-0.01em] transition-[background-color,box-shadow,color] duration-300 ${variant === 'solid' ? solid : ghost} ${className}`}
      {...rest}
    >
      {children}
    </motion.a>
  )
}

export function BrandIcon({ icon, className = 'size-4', colored = false }: { icon: SimpleIcon; className?: string; colored?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={colored ? `#${icon.hex}` : 'currentColor'} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  )
}

const toneStyle: Record<StatusTone, string> = {
  live: 'bg-lagoon',
  active: 'bg-orange',
  done: 'bg-ash',
  proto: 'bg-[#7c7cff]',
  archive: 'bg-slate',
}

export function Status({ label, tone }: { label: string; tone: StatusTone }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className="relative flex size-2">
        {tone === 'live' && <span className="absolute inset-0 animate-ping rounded-full bg-lagoon/70 motion-reduce:hidden" />}
        <span className={`relative size-2 rounded-full ${toneStyle[tone]}`} />
      </span>
      {label}
    </span>
  )
}

/** A browser window drawn in CSS, so screenshots read as web products. */
export function BrowserFrame({ src, alt, url, width, height }: { src: string; alt: string; url: string; width: number; height: number }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-carbon shadow-[0_40px_120px_-40px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
      <div className="flex h-9 items-center gap-2 px-4">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/8 px-3 py-0.5 text-[11px] text-white/55">{url}</span>
      </div>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
    </div>
  )
}

/** A phone drawn in CSS around a raw app screenshot. */
export function PhoneFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[2.6rem] bg-[#0d0d0f] p-2.5 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.7)] ring-1 ring-white/15 ${className}`}>
      <div className="relative overflow-hidden rounded-[2.1rem] bg-black">
        <img src={src} alt={alt} width={720} height={1520} loading="lazy" decoding="async" className="block aspect-[9/19] h-auto w-full object-cover object-top" />
      </div>
    </div>
  )
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

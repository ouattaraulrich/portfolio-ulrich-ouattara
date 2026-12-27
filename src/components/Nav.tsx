import { AnimatePresence, motion } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../data/profile'

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      // A section is "current" when it crosses the middle band of the viewport.
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = nav.map((n) => n.id)

export function Nav() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/8 bg-black/[0.92] backdrop-blur-xl backdrop-saturate-150">
        <nav aria-label="Navigation principale" className="shell flex h-14 items-center justify-between text-paper">
          <a href="#accueil" className="headline text-[1.05rem] tracking-[-0.02em]" onClick={() => setOpen(false)}>
            {profile.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className="relative rounded-full px-3.5 py-1.5 text-[0.86rem] text-white/65 transition-colors hover:text-white aria-[current]:text-white"
                >
                  {active === item.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/12" transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }} />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              aria-label="Mon CV (PDF)"
              className="hidden h-8 items-center gap-1.5 rounded-full bg-paper px-3.5 text-[0.82rem] font-medium text-ink transition-colors hover:bg-mist sm:inline-flex"
            >
              <Download className="size-3.5" aria-hidden />
              CV
            </a>
            <button
              type="button"
              className="-mr-2 grid size-10 place-items-center rounded-full md:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-x-0 top-14 bottom-0 bg-black/95 backdrop-blur-xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="shell flex flex-col gap-1 pt-8">
              {nav.map((item, i) => (
                <motion.li key={item.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.35 }}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`headline block py-2.5 text-4xl ${active === item.id ? 'text-paper' : 'text-white/55'}`}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-8">
                <a href={profile.cv} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 font-medium text-ink">
                  <Download className="size-4" aria-hidden />
                  Voir mon CV
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

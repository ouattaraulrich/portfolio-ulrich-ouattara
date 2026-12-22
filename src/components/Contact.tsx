import { AnimatePresence, motion } from 'motion/react'
import { Check, Loader2 } from 'lucide-react'
import { siGithub } from 'simple-icons'
import { useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { contact, profile } from '../data/profile'
import { sendMessage, validate, type ContactMessage, type FieldErrors } from '../lib/contact'
import { BrandIcon, Button, Reveal } from './ui'

type Phase = { s: 'idle' } | { s: 'sending' } | { s: 'sent'; via: 'endpoint' | 'mailto' } | { s: 'error'; message: string }

const empty: ContactMessage = { name: '', email: '', message: '' }
const configured = Boolean(contact.endpoint || contact.email)

function Field({
  id,
  label,
  error,
  textarea,
  ...input
}: { id: keyof ContactMessage; label: string; error?: string; textarea?: boolean } & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const cls = `w-full rounded-2xl bg-white/[0.06] px-4 text-paper outline-none ring-1 transition placeholder:text-white/30 focus:bg-white/[0.09] ${
    error ? 'ring-[#ff6b5e]' : 'ring-white/12 focus:ring-white/60'
  }`
  const a11y = { id, name: id, 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined }
  return (
    <div>
      <label htmlFor={id} className="text-sm text-white/60">
        {label}
      </label>
      {textarea ? <textarea {...input} {...a11y} rows={6} className={`${cls} mt-2 resize-y py-3`} /> : <input {...input} {...a11y} className={`${cls} mt-2 h-12`} />}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ff8a80]">
          {error}
        </p>
      )}
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [phase, setPhase] = useState<Phase>({ s: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)

  const set = (k: keyof ContactMessage) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // Honeypot: bots fill every field, people never see this one.
    if (new FormData(e.currentTarget).get('site')) return
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setPhase({ s: 'sending' })
    const res = await sendMessage(values, contact, AbortSignal.timeout(15000))
    if (res.ok) {
      setPhase({ s: 'sent', via: res.via })
      if (res.via === 'endpoint') setValues(empty)
    } else setPhase({ s: 'error', message: res.error })
  }

  if (phase.s === 'sent' && phase.via === 'endpoint') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-white/[0.06] p-8 ring-1 ring-white/12" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-lagoon text-ink">
          <Check className="size-6" aria-hidden />
        </span>
        <p className="headline mt-6 text-3xl">Message envoyé.</p>
        <p className="mt-3 text-white/60">Merci. Je vous réponds à l’adresse que vous avez indiquée.</p>
        <button type="button" onClick={() => setPhase({ s: 'idle' })} className="mt-8 text-sm text-white/70 underline underline-offset-4 hover:text-white">
          Écrire un autre message
        </button>
      </motion.div>
    )
  }

  const sending = phase.s === 'sending'
  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={sending}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Nom" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} />
        <Field id="email" label="E-mail" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set('email')} error={errors.email} />
      </div>
      <Field id="message" label="Message" textarea value={values.message} onChange={set('message')} error={errors.message} placeholder="Votre projet, une offre de stage ou d’emploi, une question…" />
      <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <motion.button
          type="submit"
          disabled={sending}
          whileTap={{ scale: 0.97 }}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-paper px-7 font-medium text-ink transition-colors hover:bg-mist disabled:opacity-70"
        >
          {sending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {sending ? 'Envoi en cours…' : 'Envoyer le message'}
        </motion.button>
        <AnimatePresence>
          {phase.s === 'error' && (
            <motion.p role="alert" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm text-[#ff8a80]">
              {phase.message}
            </motion.p>
          )}
          {phase.s === 'sent' && phase.via === 'mailto' && (
            <motion.p role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-white/60">
              Votre messagerie s’est ouverte avec le message prêt à partir.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink py-28 text-paper sm:py-40">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 id="contact-title" className="display text-[clamp(2.6rem,1rem+5.5vw,6.5rem)]">
            Construisons quelque chose.
          </h2>
          <p className="lede mt-8 max-w-[30ch] text-white/60">Un stage, un poste, une mission ou un projet à lancer : écrivez-moi, je réponds à chaque message.</p>
          <dl className="mt-12 space-y-6">
            <div>
              <dt className="text-sm text-white/45">GitHub</dt>
              <dd className="mt-1">
                <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-lg underline-offset-4 hover:underline">
                  <BrandIcon icon={siGithub} />
                  {profile.githubHandle}
                </a>
              </dd>
            </div>
            {contact.email && (
              <div>
                <dt className="text-sm text-white/45">E-mail</dt>
                <dd className="mt-1">
                  <a href={`mailto:${contact.email}`} className="text-lg underline-offset-4 hover:underline">
                    {contact.email}
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-white/45">Basé à</dt>
              <dd className="mt-1 text-lg">{profile.location}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          {configured ? (
            <ContactForm />
          ) : (
            <div className="rounded-3xl bg-white/[0.06] p-8 ring-1 ring-white/12">
              <p className="headline text-2xl">Le plus rapide : GitHub.</p>
              <p className="mt-3 text-white/60">Retrouvez mes projets et contactez-moi depuis mon profil.</p>
              <Button href={profile.github} target="_blank" rel="noreferrer" className="mt-8">
                <BrandIcon icon={siGithub} />
                Ouvrir mon profil GitHub
              </Button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

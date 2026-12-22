export interface ContactMessage {
  name: string
  email: string
  message: string
}

export type FieldErrors = Partial<Record<keyof ContactMessage, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validate(m: ContactMessage): FieldErrors {
  const errors: FieldErrors = {}
  if (m.name.trim().length < 2) errors.name = 'Indiquez votre nom.'
  if (!EMAIL.test(m.email.trim())) errors.email = 'Indiquez une adresse e-mail valide, par exemple nom@domaine.com.'
  if (m.message.trim().length < 10) errors.message = 'Votre message doit faire au moins 10 caractères.'
  else if (m.message.length > 5000) errors.message = 'Votre message ne doit pas dépasser 5 000 caractères.'
  return errors
}

export type SendResult = { ok: true; via: 'endpoint' | 'mailto' } | { ok: false; error: string }

/** Posts to a Formspree-compatible endpoint; without one, opens the visitor's mail app. */
export async function sendMessage(m: ContactMessage, cfg: { endpoint: string | null; email: string | null }, signal?: AbortSignal): Promise<SendResult> {
  if (cfg.endpoint) {
    try {
      const res = await fetch(cfg.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: m.name.trim(), email: m.email.trim(), message: m.message.trim(), _subject: `Portfolio : message de ${m.name.trim()}` }),
        signal,
      })
      if (res.ok) return { ok: true, via: 'endpoint' }
      if (res.status === 429) return { ok: false, error: 'Trop de messages envoyés. Réessayez dans quelques minutes.' }
      return { ok: false, error: `Le message n’a pas été envoyé (erreur ${res.status}). Réessayez, ou écrivez-moi via GitHub.` }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return { ok: false, error: 'L’envoi a pris trop de temps. Vérifiez votre connexion et réessayez.' }
      return { ok: false, error: 'Connexion impossible. Vérifiez votre réseau et réessayez.' }
    }
  }
  if (cfg.email) {
    const subject = encodeURIComponent(`Portfolio : message de ${m.name.trim()}`)
    const body = encodeURIComponent(`${m.message.trim()}\n\n${m.name.trim()} (${m.email.trim()})`)
    window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`
    return { ok: true, via: 'mailto' }
  }
  return { ok: false, error: 'Le formulaire n’est pas configuré.' }
}

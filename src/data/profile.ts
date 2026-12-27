export const profile = {
  name: 'Ulrich Ouattara',
  role: 'Développeur Web & Mobile',
  location: "Abidjan, Côte d'Ivoire",
  education: {
    degree: 'Licence 3 en Génie Informatique',
    school: "Institut Universitaire d'Abidjan (IUA)",
  },
  // From the CV.
  seeking: 'Je cherche un stage pour renforcer mes compétences et participer à des projets concrets.',
  diplomas: [
    { title: 'Licence 3 en Génie Informatique', school: "Institut Universitaire d'Abidjan", period: 'En cours' },
    { title: 'Baccalauréat série D', school: 'Institut Froebel', period: '2023 – 2024' },
  ],
  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Notions' },
    { name: 'Espagnol', level: 'Notions' },
  ],
  github: 'https://github.com/ouattaraulrich',
  /** File in public/. To update the CV, replace it and keep the name. */
  cv: '/CV_Ulrich_Ouattara.pdf',
  githubHandle: 'ouattaraulrich',
  goal: 'Devenir un développeur web et mobile capable de concevoir des applications modernes, évolutives et performantes.',
} as const

const env = import.meta.env
export const contact = {
  endpoint: env.VITE_CONTACT_ENDPOINT?.trim() || null,
  email: env.VITE_CONTACT_EMAIL?.trim() || 'ouattaraulrich08@gmail.com',
}

export const nav = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'projets', label: 'Projets' },
  { id: 'competences', label: 'Compétences' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
] as const

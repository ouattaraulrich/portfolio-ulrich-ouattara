// From the CV (CV_Ouattara_Ulrich_Developpeur_Web & Mobile 2.pdf, December 2026). Neither project has a public repository.
export interface Experience {
  title: string
  kind: string
  role: string
  period: string
  stack: string[]
  summary: string
}

export const experiences: Experience[] = [
  {
    title: 'GES Formations',
    kind: 'Application mobile',
    role: 'Développeur principal',
    period: '2025 – 2026',
    stack: ['Flutter', 'Dart', 'EmailJS'],
    summary:
      'Conception et développement d’une application qui présente les formations, gère les inscriptions des apprenants et envoie les formulaires via EmailJS. Préparation de la publication sur Google Play.',
  },
  {
    title: 'Application de parrainage IUA',
    kind: 'Application web',
    role: 'Développeur participant',
    period: '2025 – 2026',
    stack: ['Laravel', 'PHP', 'SQL'],
    summary:
      'Participation au développement d’une application qui gère les étudiants et les parrains, et attribue automatiquement les filleuls, sur une base de données relationnelle.',
  },
]

// Every fact below comes from the public repositories (README, code, commit history) as read on 2026-12-27.
// Halo is the exception: the app's repository is private, so its facts come from its public site and release.

export type Category = 'web' | 'mobile' | 'backend' | 'autre'
export type StatusTone = 'live' | 'active' | 'done' | 'proto' | 'archive'

export interface Project {
  slug: string
  name: string
  repo: string
  /** Button text when the repository is not the project's own source. */
  repoLabel?: string
  demo?: string
  demoLabel?: string
  /** My part, for team projects. */
  role?: string
  /** Year of the first commit, and month of the last push, from the GitHub API. */
  started: string
  lastPush: string
  categories: Category[]
  platform: string
  tagline: string
  problem: string
  features: string[]
  stack: string[]
  status: { label: string; tone: StatusTone }
}

const gh = (name: string) => `https://github.com/ouattaraulrich/${name}`

export const projects: Project[] = [
  {
    slug: 'quiz-arena',
    name: 'QuizArena',
    repo: gh('Quiz-Arena'),
    demo: 'https://quiz-arena-olive.vercel.app',
    started: '2026',
    lastPush: 'nov. 2026',
    categories: ['web', 'backend'],
    platform: 'Application web',
    tagline: 'Un quiz multijoueur en temps réel, sans serveur à maintenir.',
    problem:
      "Organiser un quiz en ligne équitable : les participants rejoignent par lien ou code, et la correction ne doit jamais dépendre du navigateur du joueur.",
    features: [
      'Salle d’attente et suivi des participants en direct (Supabase Realtime et Presence)',
      'Score, bonus de rapidité et temps calculés en base, jamais dans le navigateur',
      'Anti-triche pondéré : changement d’onglet, copier-coller, perte de focus… donnent un indice de suspicion de 0 à 100',
      'Partage par lien, code, WhatsApp et QR code',
      'Scores et classement verrouillés par trigger après publication',
      'Schéma SQL validé par un scénario complet exécuté sur PGlite',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'Supabase', 'PostgreSQL'],
    status: { label: 'En ligne', tone: 'live' },
  },
  {
    slug: 'nexora',
    name: 'Nexora',
    repo: gh('nexora'),
    demo: 'https://nexora-ci.onrender.com',
    started: '2026',
    lastPush: 'déc. 2026',
    categories: ['web', 'backend'],
    platform: 'Plateforme web',
    tagline: 'Mise en relation entre clients et prestataires de services en Côte d’Ivoire.',
    problem:
      "Permettre à un client de commander une prestation en confiance : l’argent est bloqué en séquestre et n’est versé au prestataire qu’une fois la mission terminée.",
    features: [
      'Portefeuille avec paiement en séquestre et remboursement automatique en cas d’annulation',
      'Chaque mouvement d’argent enregistré dans une table de transactions',
      'Avis de 1 à 5 après une mission terminée',
      'Espace administrateur : validation des prestataires, catégories, utilisateurs',
      'Chatbot NexoBot relié à l’API OpenAI',
      'Docker, migrations rejouables sans perte et mise en ligne sur Render',
    ],
    stack: ['PHP 8.2', 'MySQL 8', 'Bootstrap 5', 'Docker', 'GitHub Actions', 'Render'],
    status: { label: 'En ligne', tone: 'live' },
  },
  {
    slug: 'unibus',
    name: 'UniBus',
    repo: 'https://github.com/Lord-LEMEC/UniBus',
    started: '2026',
    lastPush: 'déc. 2026',
    role: 'Backend, dans une équipe de 4',
    categories: ['mobile', 'backend'],
    platform: 'Application mobile et serveur',
    tagline: 'Suivre son bus universitaire en temps réel.',
    problem:
      'Permettre aux étudiants de savoir où se trouve leur bus, et à l’administration de suivre les trajets et les incidents.',
    features: [
      'API NestJS avec trois rôles : étudiant, chauffeur, administrateur',
      'Positions GPS reçues des chauffeurs et diffusées en direct avec Socket.IO',
      'Lignes, arrêts et tracés géographiques avec PostGIS',
      'Notifications push : départ, bus qui approche, trajet interrompu',
      'Sessions protégées : Argon2id, JWT et jetons de renouvellement rotatifs',
      'Tests de bout en bout de l’authentification et du cycle des trajets',
    ],
    stack: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'PostGIS', 'Redis', 'Socket.IO', 'Firebase', 'Docker', 'Flutter'],
    status: { label: 'En développement', tone: 'active' },
  },
  {
    slug: 'mes-depenses',
    name: 'Mes Dépenses',
    repo: gh('gestion-depenses-flutter'),
    started: '2026',
    lastPush: 'déc. 2026',
    categories: ['mobile'],
    platform: 'Application mobile',
    tagline: 'Suivre son budget au quotidien, sans connexion et sans compte.',
    problem:
      'Savoir où part son argent chaque mois, avec des données qui restent sur le téléphone.',
    features: [
      'Budget mensuel avec jauge circulaire et alertes à 80 % et au dépassement',
      'Analyses : répartition par catégorie, évolution sur 6 mois, classement',
      'Charges fixes générées automatiquement chaque mois',
      'Export PDF du mois en cours ou de tout l’historique',
      'Mode sombre et choix de la devise (FCFA, €, $)',
      'Données 100 % locales avec SQLite, aussi dans le navigateur',
    ],
    stack: ['Flutter', 'Dart', 'SQLite', 'Provider', 'fl_chart'],
    status: { label: 'Fonctionnel', tone: 'done' },
  },
  {
    slug: 'meteo',
    name: 'Weather App',
    repo: gh('weather_app'),
    started: '2026',
    lastPush: 'déc. 2026',
    categories: ['mobile'],
    platform: 'Application mobile',
    tagline: 'La météo de n’importe quelle ville, avec un radar de pluie en direct.',
    problem: 'Consulter la météo et les précipitations à venir sans clé d’API ni compte.',
    features: [
      'Recherche de ville avec suggestions en temps réel',
      'Météo à la position GPS actuelle',
      'Prévisions sur 5 jours, lever et coucher du soleil',
      'Carte avec couche radar de précipitations (RainViewer)',
      'Mode sombre et dégradés selon la météo et l’heure',
    ],
    stack: ['Flutter', 'Dart', 'Provider', 'Open-Meteo', 'flutter_map', 'geolocator'],
    status: { label: 'Terminé', tone: 'done' },
  },
  {
    slug: 'halo',
    name: 'Halo',
    repo: gh('Halo'),
    repoLabel: 'Code du site',
    demo: 'https://halo-project-eight.vercel.app',
    demoLabel: 'Voir le site',
    started: '2026',
    lastPush: 'déc. 2026',
    categories: ['autre'],
    platform: 'Application de bureau',
    tagline: 'Une île animée en haut de l’écran Windows : musique, notifications, minuteur et batterie.',
    problem:
      'Contrôler la musique et voir l’essentiel sans quitter l’application en cours.',
    features: [
      'Lecture en cours, pochette et commandes, lues depuis Windows par un pont en C#',
      'Notifications, minuteur, état de la batterie et tâches à heure fixe',
      'Plusieurs écrans : l’île reste sur un moniteur ou suit la fenêtre active',
      'Largeur, arrondi et halo lumineux réglables',
      'Recherche quotidienne de mises à jour, installées en un clic',
      'Installateur gratuit pour Windows 10 et 11, présenté sur un site dédié',
    ],
    stack: ['Flutter', 'Dart', 'C#', '.NET', 'WinRT'],
    status: { label: 'Disponible, version 1.3.1', tone: 'live' },
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    repo: gh('jarvis_desktop'),
    started: '2026',
    lastPush: 'déc. 2026',
    categories: ['autre'],
    platform: 'Application de bureau',
    tagline: 'L’interface d’un assistant vocal : un orbe animé posé au-dessus de la barre des tâches.',
    problem:
      'Donner un visage discret à un assistant vocal : montrer quand il écoute, réfléchit ou parle, sans fenêtre qui gêne.',
    features: [
      'Orbe dessiné avec CustomPainter, dont les couleurs suivent l’état de l’assistant',
      'Fenêtre transparente : les clics passent à travers, sauf sur l’orbe',
      'Backend branché par WebSocket, avec reconnexion automatique',
      'Contrat d’événements documenté et mode démo scripté',
      'Tests du contrôleur, du protocole et du backend WebSocket',
    ],
    stack: ['Flutter', 'Dart', 'WebSocket'],
    status: { label: 'Interface terminée, backend à venir', tone: 'proto' },
  },
  {
    slug: 'memo',
    name: 'Memo',
    repo: gh('Memo'),
    started: '2025',
    lastPush: 'déc. 2026',
    categories: ['web', 'backend'],
    platform: 'Plateforme web',
    tagline: 'Les mémoires de fin d’études, relus et ouverts à tous.',
    problem:
      'Donner une seconde vie aux mémoires de fin d’études : un circuit de relecture par les enseignants, puis un catalogue public.',
    features: [
      'Trois rôles : étudiant, enseignant, administrateur',
      'Dépôt du PDF, relecture, validation ou renvoi avec commentaire',
      'Catalogue public : chaque mémoire validé reçoit une cote et une citation prête à copier',
      'Statistiques exposées par une API JSON',
      'Limitation des tentatives de connexion',
    ],
    stack: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
    status: { label: 'En développement', tone: 'active' },
  },
  {
    slug: 'djassa',
    name: 'Djassa',
    repo: gh('Djassa-E-commerce'),
    demo: 'https://djassa-nu.vercel.app',
    started: '2025',
    lastPush: 'déc. 2026',
    categories: ['web'],
    platform: 'Boutique en ligne, prototype',
    tagline: 'Une boutique immersive où les objets se découvrent en 3D.',
    problem:
      'Reprendre mon premier exercice de boutique en ligne et en faire une vraie expérience d’achat. Les produits et les prix sont fictifs.',
    features: [
      'Objets en 3D dans la page, avec choix de la couleur',
      'Recherche sans accents, filtre par catégorie et tri',
      'Panier conservé dans le navigateur',
      'Parcours de commande complet, sans paiement réel',
      'Animations réduites si le visiteur le demande',
      'Tests des prix, de la recherche et du panier',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS', 'Zustand', 'Vite', 'Blender'],
    status: { label: 'En ligne', tone: 'live' },
  },
  {
    slug: 'projet-iua',
    name: 'Services informatiques',
    repo: gh('PROJET-IUA'),
    started: '2025',
    lastPush: 'mars 2025',
    categories: ['web'],
    platform: 'Site vitrine',
    tagline: 'Site d’une entreprise de services informatiques, réalisé dans le cadre de l’IUA.',
    problem: 'Projet académique : présenter une entreprise et recueillir des demandes.',
    features: ['Présentation de l’entreprise', 'Formulaires client, fournisseur et partenaire'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    status: { label: 'Projet académique', tone: 'archive' },
  },
]

export const bySlug = (slug: string): Project => {
  const p = projects.find((x) => x.slug === slug)
  if (!p) throw new Error(`Unknown project: ${slug}`)
  return p
}

export const categoryLabels: Record<Category, string> = {
  web: 'Web',
  mobile: 'Mobile',
  backend: 'Backend',
  autre: 'Autres',
}

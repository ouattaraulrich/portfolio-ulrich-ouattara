import {
  siC,
  siCplusplus,
  siCss,
  siDart,
  siDocker,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNestjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

export interface Skill {
  name: string
  icon?: SimpleIcon
  /** Projects where the skill is used: public repos, or experiences listed on the CV. */
  usedIn: string[]
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

// "usedIn" is the evidence: a public repository or an experience from the CV (src/data/experience.ts).
export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: siReact, usedIn: ['QuizArena', 'Djassa'] },
      { name: 'Tailwind CSS', icon: siTailwindcss, usedIn: ['QuizArena', 'Djassa'] },
      { name: 'HTML5', icon: siHtml5, usedIn: ['Memo', 'Services informatiques'] },
      { name: 'CSS3', icon: siCss, usedIn: ['Nexora', 'Memo'] },
    ],
  },
  {
    title: 'Mobile',
    skills: [{ name: 'Flutter', icon: siFlutter, usedIn: ['GES Formations', 'Mes Dépenses', 'Weather App', 'Halo', 'Jarvis'] }],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'REST API', usedIn: ['UniBus', 'Memo'] },
      { name: 'Node.js', icon: siNodedotjs, usedIn: ['UniBus'] },
      { name: 'NestJS', icon: siNestjs, usedIn: ['UniBus'] },
      { name: 'Laravel', icon: siLaravel, usedIn: ['Parrainage IUA'] },
      { name: 'Socket.IO', icon: siSocketdotio, usedIn: ['UniBus'] },
    ],
  },
  {
    title: 'Langages',
    skills: [
      { name: 'Dart', icon: siDart, usedIn: ['GES Formations', 'Mes Dépenses', 'Weather App', 'Halo', 'Jarvis'] },
      { name: 'PHP', icon: siPhp, usedIn: ['Nexora', 'Memo', 'Parrainage IUA'] },
      { name: 'TypeScript', icon: siTypescript, usedIn: ['QuizArena', 'UniBus', 'Djassa'] },
      { name: 'JavaScript', icon: siJavascript, usedIn: ['Nexora', 'Memo'] },
      { name: 'C', icon: siC, usedIn: [] },
      { name: 'C++', icon: siCplusplus, usedIn: [] },
    ],
  },
  {
    title: 'Bases de données',
    skills: [
      { name: 'MySQL', icon: siMysql, usedIn: ['Nexora', 'Memo'] },
      { name: 'PostgreSQL', icon: siPostgresql, usedIn: ['QuizArena', 'UniBus'] },
      { name: 'Prisma ORM', icon: siPrisma, usedIn: ['UniBus'] },
      { name: 'Redis', icon: siRedis, usedIn: ['UniBus'] },
    ],
  },
  {
    title: 'Outils et infrastructure',
    skills: [
      { name: 'Git', icon: siGit, usedIn: ['Tous les projets'] },
      { name: 'GitHub', icon: siGithub, usedIn: ['Tous les projets'] },
      { name: 'Docker', icon: siDocker, usedIn: ['Nexora', 'UniBus'] },
    ],
  },
]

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
      { name: 'React', icon: siReact, usedIn: ['QuizArena'] },
      { name: 'Tailwind CSS', icon: siTailwindcss, usedIn: ['QuizArena'] },
      { name: 'HTML5', icon: siHtml5, usedIn: ['Memo', 'Djassa Market', 'Services informatiques'] },
      { name: 'CSS3', icon: siCss, usedIn: ['Nexora', 'Memo', 'Djassa Market'] },
    ],
  },
  {
    title: 'Mobile',
    skills: [{ name: 'Flutter', icon: siFlutter, usedIn: ['GES Formations', 'Mes Dépenses', 'Weather App', 'WinIsland', 'Jarvis'] }],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'REST API', usedIn: ['Memo'] },
      { name: 'Node.js', icon: siNodedotjs, usedIn: [] },
      { name: 'NestJS', icon: siNestjs, usedIn: [] },
      { name: 'Laravel', icon: siLaravel, usedIn: ['Parrainage IUA'] },
      { name: 'Socket.IO', icon: siSocketdotio, usedIn: [] },
    ],
  },
  {
    title: 'Langages',
    skills: [
      { name: 'Dart', icon: siDart, usedIn: ['GES Formations', 'Mes Dépenses', 'Weather App', 'WinIsland', 'Jarvis'] },
      { name: 'PHP', icon: siPhp, usedIn: ['Nexora', 'Memo', 'Parrainage IUA'] },
      { name: 'TypeScript', icon: siTypescript, usedIn: ['QuizArena'] },
      { name: 'JavaScript', icon: siJavascript, usedIn: ['Nexora', 'Memo', 'Djassa Market'] },
      { name: 'C', icon: siC, usedIn: [] },
      { name: 'C++', icon: siCplusplus, usedIn: [] },
    ],
  },
  {
    title: 'Bases de données',
    skills: [
      { name: 'MySQL', icon: siMysql, usedIn: ['Nexora', 'Memo'] },
      { name: 'PostgreSQL', icon: siPostgresql, usedIn: ['QuizArena'] },
      { name: 'Prisma ORM', icon: siPrisma, usedIn: [] },
      { name: 'Redis', icon: siRedis, usedIn: [] },
    ],
  },
  {
    title: 'Outils et infrastructure',
    skills: [
      { name: 'Git', icon: siGit, usedIn: ['Tous les projets'] },
      { name: 'GitHub', icon: siGithub, usedIn: ['Tous les projets'] },
      { name: 'Docker', icon: siDocker, usedIn: ['Nexora'] },
    ],
  },
]

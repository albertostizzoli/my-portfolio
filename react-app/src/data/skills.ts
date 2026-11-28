import type { Localized } from '../i18n/types'

export type SkillType = 'FRONT-END' | 'BACK-END' | 'DATABASE' | 'DEVOPS & TOOLS'

export interface Skill {
  name: string
  icon: string
  type: SkillType
}

export const skillFilters: { value: SkillType | ''; label: Localized<string> }[] = [
  { value: '', label: { it: 'Tutte', en: 'All' } },
  { value: 'FRONT-END', label: { it: 'Front-End', en: 'Front-End' } },
  { value: 'BACK-END', label: { it: 'Back-End', en: 'Back-End' } },
  { value: 'DATABASE', label: { it: 'Database', en: 'Database' } },
  { value: 'DEVOPS & TOOLS', label: { it: 'DevOps & Tools', en: 'DevOps & Tools' } },
]

export const skills: Skill[] = [
  {
    "name": "HTML",
    "icon": "/skills/html.svg",
    "type": "FRONT-END"
  },
  {
    "name": "CSS",
    "icon": "/skills/css.svg",
    "type": "FRONT-END"
  },
  {
    "name": "SASS",
    "icon": "/skills/sass.svg",
    "type": "FRONT-END"
  },
  {
    "name": "Bootstrap",
    "icon": "/skills/bootstrap.svg",
    "type": "FRONT-END"
  },
  {
    "name": "Tailwind",
    "icon": "/skills/tailwind.svg",
    "type": "FRONT-END"
  },
  {
    "name": "JavaScript",
    "icon": "/skills/javascript.svg",
    "type": "FRONT-END"
  },
  {
    "name": "ReactJS",
    "icon": "/skills/react.svg",
    "type": "FRONT-END"
  },
  {
    "name": "VueJS",
    "icon": "/skills/vue.svg",
    "type": "FRONT-END"
  },
  {
    "name": "ExtJS",
    "icon": "/skills/extjs.png",
    "type": "FRONT-END"
  },
  {
    "name": "PHP",
    "icon": "/skills/php.svg",
    "type": "BACK-END"
  },
  {
    "name": "CakePHP",
    "icon": "/skills/cakephp.png",
    "type": "BACK-END"
  },
  {
    "name": "Laravel",
    "icon": "/skills/laravel.svg",
    "type": "BACK-END"
  },
  {
    "name": "Java",
    "icon": "/skills/java.svg",
    "type": "BACK-END"
  },
  {
    "name": "Python",
    "icon": "/skills/python.svg",
    "type": "BACK-END"
  },
  {
    "name": "FastAPI",
    "icon": "/skills/fastapi.png",
    "type": "BACK-END"
  },
  {
    "name": "MySQL",
    "icon": "/skills/mysql.svg",
    "type": "DATABASE"
  },
  {
    "name": "PostgreSQL",
    "icon": "/skills/postgresql.png",
    "type": "DATABASE"
  },
  {
    "name": "Git",
    "icon": "/skills/git.webp",
    "type": "DEVOPS & TOOLS"
  },
  {
    "name": "NGINX",
    "icon": "/skills/nginx.webp",
    "type": "DEVOPS & TOOLS"
  },
  {
    "name": "Linux Fedora",
    "icon": "/skills/fedora.webp",
    "type": "DEVOPS & TOOLS"
  }
]

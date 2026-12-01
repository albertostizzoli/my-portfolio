import type { Localized } from "../i18n/types";

export type SkillType =
  | "FRONT-END"
  | "MOBILE"
  | "BACK-END"
  | "DATABASE"
  | "DEVOPS & TOOLS";

export type SkillFilter = SkillType | "MAIN";

/** Livello di conoscenza: 1 = nozioni, 2 = base, 3 = intermedio, 4 = avanzato */
export type SkillLevel = 1 | 2 | 3 | 4;

export type Skill = {
  name: string;
  icon: string;
  type: SkillType;
  /** Competenza che uso nel lavoro attuale (evidenziata e filtrabile con "In uso") */
  main?: boolean;
  /** Livello di conoscenza (facoltativo: se manca, non viene mostrato) */
  level?: SkillLevel;
  /** Esperienze in cui l'ho usata (titoli delle esperienze) */
  usedIn?: string[];
  /** Etichetta con cui la competenza compare nei progetti (campo `skills` di projects.ts) */
  projectTag?: string;
};

export const skillFilters: {
  value: SkillFilter | "";
  label: Localized<string>;
}[] = [
  { value: "", label: { it: "Tutte", en: "All" } },
  { value: "MAIN", label: { it: "In uso", en: "In use" } },
  { value: "FRONT-END", label: { it: "Front-End", en: "Front-End" } },
  { value: "MOBILE", label: { it: "Mobile", en: "Mobile" } },
  { value: "BACK-END", label: { it: "Back-End", en: "Back-End" } },
  { value: "DATABASE", label: { it: "Database", en: "Database" } },
  {
    value: "DEVOPS & TOOLS",
    label: { it: "DevOps & Tools", en: "DevOps & Tools" },
  },
];

export const skills: Skill[] = [
  {
    name: "HTML",
    icon: "/skills/html.svg",
    type: "FRONT-END",
    projectTag: "HTML",
    level: 3,
    usedIn: ["Boolean"],
  },
  {
    name: "CSS",
    icon: "/skills/css.svg",
    type: "FRONT-END",
    projectTag: "CSS",
    level: 3,
    usedIn: ["Boolean"],
  },
  {
    name: "SASS",
    icon: "/skills/sass.svg",
    type: "FRONT-END",
    projectTag: "SASS",
    level: 2,
    usedIn: ["Boolean"],
  },
  {
    name: "Bootstrap",
    icon: "/skills/bootstrap.svg",
    type: "FRONT-END",
    projectTag: "BOOTSTRAP",
    level: 2,
    usedIn: ["Boolean"],
  },
  {
    name: "Tailwind",
    icon: "/skills/tailwind.svg",
    type: "FRONT-END",
    projectTag: "TAILWIND",
    level: 2,
    usedIn: ["Edalab S.R.L."],
    main: true,
  },
  {
    name: "JavaScript",
    icon: "/skills/javascript.svg",
    type: "FRONT-END",
    projectTag: "JAVASCRIPT",
    level: 2,
    usedIn: ["Boolean"],
  },
  {
    name: "TypeScript",
    icon: "/skills/typescript.svg",
    type: "FRONT-END",
    level: 2,
    usedIn: ["Edalab S.R.L."],
    main: true,
  },
  {
    name: "ReactJS",
    icon: "/skills/react.svg",
    type: "FRONT-END",
    projectTag: "REACT",
    level: 2,
    usedIn: ["Edalab S.R.L.", "Developer Trainee - Python"],
    main: true,
  },
  {
    name: "React Native",
    icon: "/skills/reactnative.svg",
    type: "MOBILE",
    level: 1,
    usedIn: ["Edalab S.R.L."],
    main: true,
  },
  {
    name: "VueJS",
    icon: "/skills/vue.svg",
    type: "FRONT-END",
    level: 2,
    projectTag: "VUE",
    usedIn: ["Boolean"],
  },
  {
    name: "ExtJS",
    icon: "/skills/extjs.png",
    type: "FRONT-END",
    level: 1,
    usedIn: ["Validus S.R.L."],
  },
  {
    name: "PHP",
    icon: "/skills/php.svg",
    type: "BACK-END",
    level: 1,
    usedIn: ["Boolean", "Validus S.R.L."],
  },
  {
    name: "CakePHP",
    icon: "/skills/cakephp.png",
    type: "BACK-END",
    level: 1,
    usedIn: ["Validus S.R.L."],
  },
  {
    name: "Laravel",
    icon: "/skills/laravel.svg",
    type: "BACK-END",
    level: 1,
    projectTag: "LARAVEL",
    usedIn: ["Boolean"],
  },
  {
    name: "Java",
    icon: "/skills/java.svg",
    type: "BACK-END",
    level: 1,
    usedIn: ["Experis Academy"],
  },
  {
    name: "Python",
    icon: "/skills/python.svg",
    type: "BACK-END",
    projectTag: "PYTHON",
    level: 1,
    usedIn: ["Developer Trainee - Python"],
  },
  {
    name: "FastAPI",
    icon: "/skills/fastapi.png",
    type: "BACK-END",
    projectTag: "FASTAPI",
    level: 1,
    usedIn: ["Developer Trainee - Python"],
  },
  {
    name: "MySQL",
    icon: "/skills/mysql.svg",
    type: "DATABASE",
    projectTag: "MySQL",
    level: 2,
    usedIn: ["Boolean"],
  },
  {
    name: "PostgreSQL",
    icon: "/skills/postgresql.png",
    type: "DATABASE",
    level: 2,
    usedIn: ["Validus S.R.L."],
  },
  {
    name: "Git",
    icon: "/skills/git.webp",
    type: "DEVOPS & TOOLS",
    level: 2,
    projectTag: "GIT",
    usedIn: [
      "Boolean",
      "Validus S.R.L.",
      "Developer Trainee - Python",
      "Edalab S.R.L.",
    ],
    main: true,
  },
  {
    name: "NGINX",
    icon: "/skills/nginx.webp",
    type: "DEVOPS & TOOLS",
    level: 1,
    usedIn: ["Validus S.R.L."],
  },
  {
    name: "Linux",
    icon: "/skills/linux.svg",
    type: "DEVOPS & TOOLS",
    level: 2,
    usedIn: ["Validus S.R.L.", "Edalab S.R.L."],
  },
  {
    name: "macOS",
    icon: "/skills/macos.svg",
    type: "DEVOPS & TOOLS",
    level: 2,
    usedIn: ["Edalab S.R.L."],
    main: true,
  },
];

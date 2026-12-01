import type { Localized } from "../i18n/types";

export type SocialLink = {
  label: Localized<string>;
  href: string;
  icon: "github" | "cv" | "linkedin";
};

export type NavItem = {
  index: string;
  label: Localized<string>;
  id: string;
};

export type AboutBlock = {
  title: string;
  text: string;
};

export const heroPhrases: Localized<readonly string[]> = {
  it: ["Mi chiamo", "Alberto Stizzoli", "e sono un Web & Mobile Developer"],
  en: ["My name is", "Alberto Stizzoli", "and I'm a Web & Mobile Developer"],
};

export const socialLinks: SocialLink[] = [
  {
    label: { it: "GitHub", en: "GitHub" },
    href: "https://github.com/albertostizzoli",
    icon: "github",
  },
  {
    label: { it: "Curriculum", en: "Resume" },
    href: "https://drive.google.com/file/d/1qMkYVjp6Hr7E3ksI6cmfrQ5N_6mHwFP6/view?usp=drive_link",
    icon: "cv",
  },
  {
    label: { it: "LinkedIn", en: "LinkedIn" },
    href: "https://www.linkedin.com/in/alberto-stizzoli-82a676260/",
    icon: "linkedin",
  },
];

export const navItems: NavItem[] = [
  { index: "01.", label: { it: "Chi sono", en: "About me" }, id: "about-me" },
  { index: "02.", label: { it: "Competenze", en: "Skills" }, id: "skills" },
  {
    index: "03.",
    label: { it: "Esperienze", en: "Experience" },
    id: "experience",
  },
  { index: "04.", label: { it: "Progetti", en: "Projects" }, id: "projects" },
];

export const profileImage = "/img/myimage.jpg";

export const aboutBlocks: Localized<AboutBlock[]> = {
  it: [
    {
      title: "🌟 Il mio percorso",
      text: "Mi sono avvicinato alla programmazione per pura curiosità e, con il tempo, mi sono appassionato a creare esperienze digitali semplici da usare. Un corso di Web Development mi ha dato una solida base nelle tecnologie fondamentali, che ho consolidato lavorando su progetti diversi e imparando strumenti e approcci nuovi.",
    },
    {
      title: "🚀 Cosa mi motiva",
      text: "Quello che amo dello sviluppo web è trasformare un'idea in qualcosa che funziona: vedere un'applicazione prendere forma e comportarsi come previsto è ciò che mi spinge a migliorare ogni giorno. Ogni progetto è l'occasione per imparare nuove tecnologie e crescere, adattandomi ai cambiamenti del settore.",
    },
  ],
  en: [
    {
      title: "🌟 My journey",
      text: "I got into programming out of pure curiosity and, over time, grew passionate about building digital experiences that are simple to use. A Web Development course gave me a solid foundation in the core technologies, which I strengthened by working on a variety of projects and learning new tools and approaches.",
    },
    {
      title: "🚀 What motivates me",
      text: "What I love about web development is turning an idea into something that works: seeing an application take shape and behave as intended is what pushes me to improve every day. Every project is a chance to learn new technologies and grow, while adapting to changes in the industry.",
    },
  ],
};

export const contactEmail = "albertostizzoli60@gmail.com";

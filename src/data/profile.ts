import type { Localized } from "../i18n/types";

export interface SocialLink {
  label: Localized<string>;
  href: string;
  icon: "github" | "cv" | "linkedin";
}

export interface NavItem {
  index: string;
  label: Localized<string>;
  id: string;
}

export interface AboutBlock {
  title: string;
  text: string;
}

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
    href: "https://drive.google.com/file/d/1UgzHFx3dXB5mqaGvGYH976smbG3e7hYS/view?usp=drive_link",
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
      text: "Ho iniziato ad avvicinarmi al mondo della programmazione spinto dalla pura curiosità, ma con il tempo mi sono appassionato nel creare esperienze digitali funzionali e intuitive. Per approfondire le mie conoscenze, ho seguito un corso di Web Development, che mi ha fornito una solida base nelle tecnologie fondamentali per lo sviluppo web. Questa esperienza si è consolidata lavorando su una varietà di progetti, che mi ha permesso di approfondire diverse tecnologie e approcci, sviluppando un'abilità nel creare soluzioni scalabili e robuste.",
    },
    {
      title: "🚀 Cosa mi motiva",
      text: "Quello che amo dello sviluppo web è la possibilità di trasformare idee in realtà. La soddisfazione di vedere un'applicazione prendere forma e funzionare esattamente come previsto è ciò che mi spinge a migliorarmi ogni giorno. Sono motivato dalla continua possibilità di apprendere e applicare nuove tecnologie per creare soluzioni sempre più efficienti e innovative. Ogni progetto rappresenta una nuova sfida, un'opportunità di esplorare e risolvere problemi complessi, che mi stimola a crescere professionalmente e ad adattarmi rapidamente ai cambiamenti del settore.",
    },
  ],
  en: [
    {
      title: "🌟 My journey",
      text: "I started getting closer to the world of programming driven by pure curiosity, but over time I became passionate about creating functional and intuitive digital experiences. To deepen my knowledge, I took a Web Development course, which gave me a solid foundation in the fundamental technologies of web development. This experience was consolidated by working on a variety of projects, which allowed me to explore different technologies and approaches, developing the ability to create scalable and robust solutions.",
    },
    {
      title: "🚀 What motivates me",
      text: "What I love about web development is the possibility of turning ideas into reality. The satisfaction of seeing an application take shape and work exactly as intended is what pushes me to improve every day. I am motivated by the constant opportunity to learn and apply new technologies to create ever more efficient and innovative solutions. Every project is a new challenge, an opportunity to explore and solve complex problems, which stimulates me to grow professionally and to adapt quickly to changes in the industry.",
    },
  ],
};

export const contactEmail = "albertostizzoli60@gmail.com";

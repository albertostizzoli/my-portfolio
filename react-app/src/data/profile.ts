export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'cv' | 'linkedin'
}

export interface NavItem {
  index: string
  label: string
  id: string
}

export interface AboutBlock {
  title: string
  text: string
}

export const heroPhrases = ['Mi chiamo', 'Alberto Stizzoli', 'e sono un Web Developer'] as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/albertostizzoli', icon: 'github' },
  {
    label: 'Curriculum',
    href: 'https://drive.google.com/file/d/1UgzHFx3dXB5mqaGvGYH976smbG3e7hYS/view?usp=drive_link',
    icon: 'cv',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alberto-stizzoli-82a676260/',
    icon: 'linkedin',
  },
]

export const navItems: NavItem[] = [
  { index: '01.', label: 'Chi sono', id: 'about-me' },
  { index: '02.', label: 'Competenze', id: 'skills' },
  { index: '03.', label: 'Esperienze', id: 'experience' },
  { index: '04.', label: 'Progetti', id: 'projects' },
]

export const profileImage = '/img/myimage.jpg'

export const aboutBlocks: AboutBlock[] = [
  {
    title: '🌟 Il mio percorso',
    text: "Ho iniziato ad avvicinarmi al mondo della programmazione spinto dalla pura curiosità, ma con il tempo mi sono appassionato nel creare esperienze digitali funzionali e intuitive. Per approfondire le mie conoscenze, ho seguito un corso di Web Development, che mi ha fornito una solida base nelle tecnologie fondamentali per lo sviluppo web. Questa esperienza si è consolidata lavorando su una varietà di progetti, che mi ha permesso di approfondire diverse tecnologie e approcci, sviluppando un'abilità nel creare soluzioni scalabili e robuste.",
  },
  {
    title: '🚀 Cosa mi motiva',
    text: "Quello che amo dello sviluppo web è la possibilità di trasformare idee in realtà. La soddisfazione di vedere un'applicazione prendere forma e funzionare esattamente come previsto è ciò che mi spinge a migliorarmi ogni giorno. Sono motivato dalla continua possibilità di apprendere e applicare nuove tecnologie per creare soluzioni sempre più efficienti e innovative. Ogni progetto rappresenta una nuova sfida, un'opportunità di esplorare e risolvere problemi complessi, che mi stimola a crescere professionalmente e ad adattarmi rapidamente ai cambiamenti del settore.",
  },
]

// TODO: sostituisci con la tua email pubblica di contatto
export const contactEmail = 'tua-email@esempio.it'

export const shortcutsHint = '1–5 sezioni'

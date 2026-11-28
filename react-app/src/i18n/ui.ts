import type { Lang } from './types'

// Testi dell'interfaccia. `en` deve avere esattamente la stessa forma di `it`
// (lo garantisce il tipo UiStrings): se manca una traduzione, TypeScript segnala l'errore.
const it = {
  nav: {
    shortcutTip: (n: number) => `Scorciatoia da tastiera: premi ${n}`,
  },
  hero: {
    cta: 'Vedi i progetti',
    hintBefore: 'Premi',
    hintAfter: 'per saltare alle sezioni',
  },
  sections: {
    about: 'Chi sono',
    skills: 'Competenze',
    experience: 'Esperienze',
    projects: 'Progetti',
    contact: 'Contatti',
  },
  copy: { copied: 'copiato negli appunti!' },
  contact: {
    title: 'Costruiamo qualcosa insieme?',
    body: "Scrivimi per una collaborazione, un'opportunità di lavoro o anche solo per fare due chiacchiere sul codice.",
  },
  form: {
    errors: {
      name: 'Inserisci il tuo nome (almeno 2 caratteri).',
      email: 'Inserisci un indirizzo email valido.',
      message: 'Il messaggio deve avere almeno 10 caratteri.',
    },
    messagePlaceholder: '"Ciao Alberto, ti scrivo per..."',
    sending: 'invio in corso...',
    successTitle: 'Messaggio inviato!',
    successText: '$ exit 0 — grazie, ti risponderò il prima possibile.',
    again: 'invia un altro messaggio',
    error: "Errore durante l'invio. Riprova tra poco o scrivimi direttamente via email.",
  },
  project: {
    back: 'Indietro',
    breadcrumb: 'progetti',
    counter: (id: string, total: number) => `progetto #${id} di ${total}`,
    tabs: { description: 'Descrizione', technologies: 'Tecnologie', type: 'Tipo', links: 'Links' },
    viewProject: 'Visualizza Progetto',
    hintTabs: 'schede',
    hintProjects: 'progetti',
    hintBack: 'indietro',
    prev: 'Progetto precedente',
    next: 'Progetto successivo',
    first: 'Primo progetto',
    last: 'Ultimo progetto',
  },
  loader: { welcome: 'Benvenuto', loading: 'Caricamento' },
  notFound: { title: 'Pagina non trovata', home: 'Torna alla home' },
  prefs: {
    toLight: 'Passa al tema chiaro',
    toDark: 'Passa al tema scuro',
    language: 'Lingua',
    menu: 'Menu',
  },
}

export type UiStrings = typeof it

const en: UiStrings = {
  nav: {
    shortcutTip: (n) => `Keyboard shortcut: press ${n}`,
  },
  hero: {
    cta: 'View projects',
    hintBefore: 'Press',
    hintAfter: 'to jump to sections',
  },
  sections: {
    about: 'About me',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
  },
  copy: { copied: 'copied to clipboard!' },
  contact: {
    title: 'Shall we build something together?',
    body: 'Write to me about a collaboration, a job opportunity, or just to chat about code.',
  },
  form: {
    errors: {
      name: 'Enter your name (at least 2 characters).',
      email: 'Enter a valid email address.',
      message: 'The message must be at least 10 characters long.',
    },
    messagePlaceholder: `"Hi Alberto, I'm writing to..."`,
    sending: 'sending...',
    successTitle: 'Message sent!',
    successText: "$ exit 0 — thanks, I'll get back to you as soon as possible.",
    again: 'send another message',
    error: 'Something went wrong while sending. Please try again shortly or email me directly.',
  },
  project: {
    back: 'Back',
    breadcrumb: 'projects',
    counter: (id, total) => `project #${id} of ${total}`,
    tabs: { description: 'Description', technologies: 'Technologies', type: 'Type', links: 'Links' },
    viewProject: 'View Project',
    hintTabs: 'tabs',
    hintProjects: 'projects',
    hintBack: 'back',
    prev: 'Previous project',
    next: 'Next project',
    first: 'First project',
    last: 'Last project',
  },
  loader: { welcome: 'Welcome', loading: 'Loading' },
  notFound: { title: 'Page not found', home: 'Back to home' },
  prefs: {
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    language: 'Language',
    menu: 'Menu',
  },
}

export const ui: Record<Lang, UiStrings> = { it, en }

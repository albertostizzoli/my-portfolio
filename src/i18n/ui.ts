import type { Lang } from "./types";

// Testi dell'interfaccia. `en` deve avere esattamente la stessa forma di `it`
// (lo garantisce il tipo UiStrings): se manca una traduzione, TypeScript segnala l'errore.
const it = {
  hero: {
    cta: "Vedi i progetti",
    hintBefore: "Premi",
    hintAfter: "per saltare alle sezioni",
  },
  sections: {
    about: "Chi sono",
    skills: "Competenze",
    experience: "Esperienze",
    projects: "Progetti",
    contact: "Contatti",
  },
  skills: {
    main: "in uso",
    hint: "Clicca su una competenza per i dettagli",
    close: "Chiudi",
    legendMain: "In uso nel lavoro attuale",
    status: "Stato",
    inUse: "In uso",
    notInUse: "Non in uso",
    level: "Livello",
    levels: {
      1: "Nozioni",
      2: "Base",
      3: "Intermedio",
      4: "Avanzato",
    } as Record<1 | 2 | 3 | 4, string>,
    levelHints: {
      1: "So cos'è e l'ho provato",
      2: "Lo uso con la documentazione a portata di mano",
      3: "Lo uso in autonomia nei casi comuni",
      4: "Lo uso in autonomia anche nei casi complessi e so spiegare le mie scelte",
    } as Record<1 | 2 | 3 | 4, string>,
    usedIn: "Usata in",
    page: "Pagina",
    projects: "Progetti",
  },
  copy: { copied: "copiato negli appunti!" },
  contact: {
    title: "Costruiamo qualcosa insieme?",
    body: "Scrivimi per una collaborazione, un'opportunità di lavoro o anche solo per fare due chiacchiere sul codice.",
  },
  form: {
    errors: {
      name: "Inserisci il tuo nome (almeno 2 caratteri).",
      email: "Inserisci un indirizzo email valido.",
      message: "Il messaggio deve avere almeno 10 caratteri.",
    },
    messagePlaceholder: '"Ciao Alberto, ti scrivo per..."',
    send: "invia_messaggio()",
    sending: "invio in corso...",
    successTitle: "Messaggio inviato!",
    successText: "$ exit 0 — grazie, ti risponderò il prima possibile.",
    again: "invia un altro messaggio",
    error:
      "Errore durante l'invio. Riprova tra poco o scrivimi direttamente via email.",
  },
  project: {
    back: "Indietro",
    breadcrumb: "progetti",
    counter: (id: string, total: number) => `progetto #${id} di ${total}`,
    tabs: {
      description: "Descrizione",
      technologies: "Tecnologie",
      type: "Tipo",
      links: "Links",
    },
    viewProject: "Visualizza Progetto",
    hintTabs: "schede",
    hintProjects: "progetti",
    hintBack: "indietro",
    prev: "Progetto precedente",
    next: "Progetto successivo",
    first: "Primo progetto",
    last: "Ultimo progetto",
  },
  experience: { prev: "Esperienza precedente", next: "Esperienza successiva" },
  loader: { welcome: "Benvenuto", loading: "Caricamento" },
  notFound: { title: "Pagina non trovata", home: "Torna alla home" },
  prefs: {
    toLight: "Tema chiaro",
    toDark: "Tema scuro",
    language: "Seleziona Lingua",
    menu: "Menu",
  },
};

export type UiStrings = typeof it;

const en: UiStrings = {
  hero: {
    cta: "View projects",
    hintBefore: "Press",
    hintAfter: "to jump to sections",
  },
  sections: {
    about: "About me",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  skills: {
    main: "in use",
    hint: "Click a skill for details",
    close: "Close",
    legendMain: "In use in my current job",
    status: "Status",
    inUse: "In use",
    notInUse: "Not in use",
    level: "Level",
    levels: { 1: "Familiar", 2: "Basic", 3: "Intermediate", 4: "Advanced" },
    levelHints: {
      1: "I know what it is and have tried it",
      2: "I use it with the docs at hand",
      3: "I use it on my own for common cases",
      4: "I use it on my own even for complex cases and can explain my choices",
    },
    usedIn: "Used in",
    page: "Page",
    projects: "Projects",
  },
  copy: { copied: "copied to clipboard!" },
  contact: {
    title: "Shall we build something together?",
    body: "Write to me about a collaboration, a job opportunity, or just to chat about code.",
  },
  form: {
    errors: {
      name: "Enter your name (at least 2 characters).",
      email: "Enter a valid email address.",
      message: "The message must be at least 10 characters long.",
    },
    messagePlaceholder: `"Hi Alberto, I'm writing to..."`,
    send: "send_message()",
    sending: "sending...",
    successTitle: "Message sent!",
    successText: "$ exit 0 — thanks, I'll get back to you as soon as possible.",
    again: "send another message",
    error:
      "Something went wrong while sending. Please try again shortly or email me directly.",
  },
  project: {
    back: "Back",
    breadcrumb: "projects",
    counter: (id, total) => `project #${id} of ${total}`,
    tabs: {
      description: "Description",
      technologies: "Technologies",
      type: "Type",
      links: "Links",
    },
    viewProject: "View Project",
    hintTabs: "tabs",
    hintProjects: "projects",
    hintBack: "back",
    prev: "Previous project",
    next: "Next project",
    first: "First project",
    last: "Last project",
  },
  experience: { prev: "Previous experience", next: "Next experience" },
  loader: { welcome: "Welcome", loading: "Loading" },
  notFound: { title: "Page not found", home: "Back to home" },
  prefs: {
    toLight: "Light theme",
    toDark: "Dark theme",
    language: "Select Language",
    menu: "Menu",
  },
};

export const ui: Record<Lang, UiStrings> = { it, en };

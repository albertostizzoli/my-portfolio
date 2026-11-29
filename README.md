# Alberto Stizzoli · Portfolio

Portfolio personale con estetica **Dark Tech / Bento**, pensato come un piccolo ambiente da sviluppatore
(finestre terminale, titoli stile commento, scorciatoie da tastiera).

## Stack

- **React 19** + **TypeScript** (Vite)
- **Tailwind CSS v4** (token colore come variabili CSS)
- **react-router-dom** per il routing
- **lucide-react** per le icone (le icone dei brand sono SVG inline locali)
- Font: *Space Grotesk* e *JetBrains Mono* (Google Fonts)

## Funzionalità

- **Dark / Light Mode** – Dark di default; il Light è un tema "IDE chiaro" ad alto contrasto.
  La scelta è salvata in `localStorage` e applicata prima del render (nessun lampo del tema sbagliato).
- **Bilingue IT / EN** – italiano di default, menu a tendina nella Navbar, scelta salvata in `localStorage`.
  Tradotti interfaccia, loader, dati dei progetti, esperienze e testi di presentazione.
- **Loader "Benvenuto" / "Welcome"** all'apertura del sito (3 secondi).
- **Home** con 5 sezioni: Chi sono, Competenze, Esperienze, Progetti, Contatti (con filtri per competenze e progetti).
- **Dettaglio progetto** (`/project/:id`) in stile editor, con 4 schede e navigazione tra progetti.
- **Pagina 404** per rotte o progetti inesistenti.
- **Form di contatto** per [Netlify Forms](https://docs.netlify.com/forms/setup/) con validazione client-side,
  honeypot anti-spam e messaggio di conferma.
- **Copia email** con feedback visivo.
- **Scorciatoie da tastiera**

  | Dove | Tasti | Azione |
  |---|---|---|
  | Home | `1`–`5` | salta alla sezione |
  | Dettaglio progetto | `Esc` | torna alla sezione Progetti |
  | Dettaglio progetto | `←` `→` | progetto precedente / successivo |
  | Dettaglio progetto | `1`–`4` | cambia scheda |

## Comandi

```bash
npm install      # installa le dipendenze
npm run dev      # avvia il server di sviluppo
npm run build    # controllo TypeScript + build di produzione in dist/
npm run preview  # anteprima della build
npm run lint     # oxlint
```

## Struttura

```
src/
├── App.tsx                 # loader + routing (/, /project/:id, *)
├── pages/                  # HomePage, ProjectPage, NotFoundPage
├── components/
│   ├── layout/             # Navbar, Footer, PrefsControls, LanguageMenu
│   ├── home/               # Hero, About, DeveloperCard, Skills, Experience, Projects, Contact
│   ├── project/            # ProjectTopBar, ProjectEditor
│   ├── contact/            # ContactForm (Netlify Forms)
│   ├── ui/                 # Window, Section, SectionTitle, FilterChips, StatusBadge, CopyEmailButton, icons
│   ├── Loader.tsx
│   └── ScrollManager.tsx   # scroll alle sezioni (#hash) / in cima al cambio pagina
├── context/                # PreferencesProvider (tema + lingua) e hook usePreferences
├── hooks/                  # useShortcuts, useTypewriter
├── i18n/                   # tipi delle lingue e dizionario dei testi dell'interfaccia (ui.ts)
├── data/                   # profile, skills, experiences, projects (tipizzati e bilingue)
└── index.css               # Tailwind + token dei temi (dark/light)
public/
├── img/                    # foto del profilo e screenshot dei progetti
├── skills/                 # icone delle tecnologie (locali, nessun CDN)
└── _redirects              # fallback SPA per Netlify
```

## Come modificare i contenuti

- **Progetti, competenze, esperienze, testi di presentazione**: file in `src/data/`.
  I testi traducibili hanno la forma `{ it: '...', en: '...' }` (tipo `Localized<T>`).
- **Email di contatto e link social**: `src/data/profile.ts`.
- **Testi dell'interfaccia**: `src/i18n/ui.ts`.
- **Colori dei temi**: variabili CSS in `src/index.css` (`:root` per il Dark, `:root[data-theme='light']` per il Light).

### Aggiungere una lingua

1. In `src/i18n/types.ts`: aggiungi il codice al tipo `Lang`, a `languages` e il nome in `languageNames`.
2. In `src/i18n/ui.ts`: aggiungi la traduzione dell'interfaccia.
3. In `src/data/`: aggiungi la lingua ai valori `Localized`.

TypeScript segnala come errore di build ogni traduzione mancante.

## Deploy su Netlify

- **Base directory**: vuota (il progetto è nella root del repository)
- **Variabile d'ambiente**: `NODE_VERSION` = `22` (Vite 8 richiede Node 20.19+ o 22.12+)
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- `public/_redirects` fa funzionare i link diretti a `/project/:id`.
- **Form**: in `index.html` c'è un form "fantasma" con `name="contact"` che permette a Netlify di rilevarlo al deploy
  (l'app è una SPA). I campi devono restare `name`, `email`, `message` (+ honeypot `bot-field`).
  In `npm run dev` l'invio è simulato; quello reale funziona solo su Netlify.

export interface ExperienceItem {
  label?: string
  text: string
}

export interface Experience {
  title: string
  name: string
  period: string
  intro: string
  listHeading?: string
  items: ExperienceItem[]
}

export const experiences: Experience[] = [
  {
    "title": "Developer Trainee - Python",
    "name": "Python Developer",
    "period": "Giugno 2025 - Dicembre 2025",
    "intro": "Approfondimento teorico e pratico in autonomia del linguaggio Python e del framework FastAPI con studio della sintassi, OOP e concetti chiave con creazione di alcuni progetti fra cui:",
    "items": [
      {
        "text": "Applicazione grafica che simula il lancio di uno o più dadi realizzata con Python e Tkinter;"
      },
      {
        "text": "Applicazione desktop semplice e intuitiva per convertire valute in tempo reale utilizzando l'ExchangeRate API realizzata con Python e Tkinter;"
      },
      {
        "text": "Applicazione Python sviluppata con Tkinter che permette di selezionare casualmente un alunno da una classe;"
      },
      {
        "text": "API REST realizzata con FastAPI per gestire post di tipo blog, salvandoli in un file JSON locale tramite le operazioni CRUD;"
      },
      {
        "text": "TravelDiary realizzato con React e FastAPI, un diario digitale in cui l’utente può salvare i suoi viaggi e tappe, con l’aggiunta di una Chat con l’AI in cui l’utente puó ricevere consigli per i propri viaggi;"
      }
    ]
  },
  {
    "title": "Validus S.R.L.",
    "name": "Developer ExtJS / cakePHP / PostgreSQL",
    "period": "Dicembre 2024 - Maggio 2025",
    "intro": "Durante la mia esperienza in Validus Srl ho collaborato allo sviluppo di un gestionale aziendale simulato per un’impresa informatica (caso di studio) specializzata nella vendita di computer e accessori. Il progetto mi ha permesso di mettere in pratica diverse competenze nello sviluppo software, sia lato applicativo che infrastrutturale:",
    "items": [
      {
        "label": "Front-End (ExtJS):",
        "text": "Progettazione e sviluppo di interfacce web interattive tramite il framework Sencha ExtJS;"
      },
      {
        "label": "Back-End (CakePHP):",
        "text": "Implementazione della logica applicativa server-side attraverso il framework CakePHP;"
      },
      {
        "label": "Database (PostgreSQL):",
        "text": "Gestione di database relazionali, con particolare attenzione a query, ottimizzazione e modellazione dei dati;"
      },
      {
        "label": "Linux & Nginx:",
        "text": "Configurazione e gestione dell’ambiente server, ottimizzando il sistema operativo Linux Fedora e il web server NGINX;"
      },
      {
        "label": "SOAP & SoapUI:",
        "text": "Implementazione e collaudo di servizi SOAP, utilizzando SoapUI per il testing e la validazione delle integrazioni;"
      },
      {
        "label": "Web Scraping:",
        "text": "Realizzazione di script in PHP per l’estrazione automatizzata di dati da siti web;"
      },
      {
        "label": "WebSockets:",
        "text": "Sviluppo di meccanismi di comunicazione in tempo reale tra client e server;"
      }
    ]
  },
  {
    "title": "Experis Academy",
    "name": "Java Developer",
    "period": "Marzo 2024 - Maggio 2024",
    "intro": "Percorso formativo della durata di 6 settimane, durante le quali ho avuto l'opportunità di approfondire i concetti fondamentali della programmazione orientata agli oggetti (OOP) utilizzando il linguaggio JAVA. Le lezioni teoriche, strutturate in modo da fornire una base solida sulle principali nozioni di OOP, sono state integrate da esercitazioni pratiche pomeridiane che ho svolto in autonomia, permettendomi di mettere in pratica quanto appreso e sviluppare una comprensione più profonda delle tematiche trattate. Il corso ha incluso anche attività di problem-solving e revisione del codice, utili per consolidare le competenze acquisite e per affrontare situazioni reali di sviluppo software, in particolare:",
    "items": [
      {
        "label": "Java v.8:",
        "text": "Programmazione con Java SE 8"
      },
      {
        "label": "OOP:",
        "text": "Principi di programmazione orientata agli oggetti"
      },
      {
        "label": "JDK:",
        "text": "Ambiente di sviluppo Java (Java Development Kit)"
      },
      {
        "label": "Maven:",
        "text": "Gestione delle dipendenze e automazione di build"
      }
    ]
  },
  {
    "title": "Boolean",
    "name": "Jr Full Stack Web Developer Trainee",
    "period": "Agosto 2023 - Febbraio 2024",
    "intro": "Esperienza formativa di 700 ore, caratterizzata da un forte approccio pratico, durante la quale ho studiato tecnologie sia dal lato Front-End che dal lato Back-End. Questo percorso mi ha permesso di sviluppare una solida mentalità da programmatore, affinando le mie capacità di problem-solving e approccio logico alla risoluzione delle sfide tecniche. Inoltre, ho avuto l'opportunità di collaborare attivamente in un team, partecipando allo sviluppo completo di un sito web, il che mi ha consentito di acquisire competenze non solo tecniche, ma anche relazionali, come la gestione del lavoro di squadra, la coordinazione e il rispetto delle scadenze. Grazie a questa esperienza, ho potuto migliorare la mia capacità di lavorare in modo efficace in un ambiente collaborativo e di affrontare progetti complessi in modo organizzato e orientato al risultato.",
    "listHeading": "COMPETENZE",
    "items": [
      {
        "label": "HTML",
        "text": "Linguaggio di markup per la creazione di pagine web"
      },
      {
        "label": "CSS",
        "text": "Stilizzazione e layout per il design di siti web"
      },
      {
        "label": "JavaScript",
        "text": "Linguaggio Front-End per interfacce utente dinamiche e reattive"
      },
      {
        "label": "Vue.js v.3",
        "text": "Framework Front-End reattivo scritto in JavaScript"
      },
      {
        "label": "PHP v.8",
        "text": "Linguaggio di programmazione server-side"
      },
      {
        "label": "MySQL v.5",
        "text": "Database relazionale per la gestione dei dati"
      },
      {
        "label": "Laravel v.9 v.10",
        "text": "Framework PHP per lo sviluppo web in MVC"
      }
    ]
  }
]

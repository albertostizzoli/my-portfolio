import type { Localized } from "../i18n/types";

export interface ExperienceItem {
  label?: string;
  text: string;
}

export interface Experience {
  title: string;
  name: string;
  period: string;
  intro: string;
  listHeading?: string;
  items: ExperienceItem[];
}

export const experiences: Localized<Experience[]> = {
  it: [
    {
      title: "Edalab S.R.L.",
      name: "Front-end / Mobile Developer",
      period: "Marzo 2026 - Presente",
      intro:
        "Durante questa esperienza in Edalab, ho acquisito esperienza nello sviluppo di soluzioni IoT: ho avuto modo di entrare in questo mondo sviluppando interfacce per dispositivi connessi, lavorando a prodotti che vanno dalle interfacce web alle app mobile. Ho ampliato le mie conoscenze di Front-end, in particolare React e TypeScript, e ho iniziato a sviluppare app mobile con React Native, costruendo applicazioni per il sistema operativo Android. Di recente sto acquisendo esperienza anche come Software Tester. Le principali competenze che ho utilizzato:",
      listHeading: "COMPETENZE",
      items: [
        {
          label: "ReactJS: ",
          text: "Libreria JavaScript per costruire interfacce utente a componenti riutilizzabili",
        },
        {
          label: "React Native: ",
          text: "Framework per sviluppare app mobile (in particolare Android) usando React",
        },
        {
          label: "TypeScript: ",
          text: "Superset di JavaScript con tipizzazione statica, per scrivere codice più sicuro e manutenibile",
        },
        {
          label: "Tailwind: ",
          text: "Framework CSS utility-first per creare interfacce responsive direttamente nel markup",
        },
      ],
    },
    {
      title: "Developer Trainee - Python",
      name: "Python Developer",
      period: "Giugno 2025 - Dicembre 2025",
      intro:
        "Approfondimento teorico e pratico in autonomia del linguaggio Python e del framework FastAPI, con studio della sintassi, della programmazione a oggetti (OOP) e dei concetti chiave. Ho messo in pratica quanto appreso realizzando diverse applicazioni desktop con Python e Tkinter, un'API REST con FastAPI (operazioni CRUD) e TravelDiary, un diario di viaggio con React e FastAPI che integra una chat AI per i consigli sulle destinazioni.",
      listHeading: "COMPETENZE",
      items: [
        {
          label: "Python: ",
          text: "Linguaggio di programmazione versatile e leggibile, usato per applicazioni desktop, script e back-end",
        },
        {
          label: "FastAPI: ",
          text: "Framework Python moderno e veloce per creare API REST, con validazione automatica dei dati e documentazione integrata",
        },
      ],
    },
    {
      title: "Validus S.R.L.",
      name: "Developer ExtJS / cakePHP / PostgreSQL",
      period: "Dicembre 2024 - Maggio 2025",
      intro:
        "Durante la mia esperienza in Validus Srl ho collaborato allo sviluppo di un gestionale aziendale simulato per un’impresa informatica (caso di studio) specializzata nella vendita di computer e accessori. Il progetto mi ha permesso di mettere in pratica diverse competenze nello sviluppo software, sia lato applicativo che infrastrutturale:",
      listHeading: "COMPETENZE",
      items: [
        {
          label: "ExtJS: ",
          text: "Progettazione e sviluppo di interfacce web interattive tramite il framework Sencha ExtJS;",
        },
        {
          label: "CakePHP: ",
          text: "Implementazione della logica applicativa server-side attraverso il framework CakePHP;",
        },
        {
          label: "PostgreSQL: ",
          text: "Gestione di database relazionali, con particolare attenzione a query, ottimizzazione e modellazione dei dati;",
        },
        {
          label: "Linux & Nginx: ",
          text: "Configurazione e gestione dell’ambiente server, ottimizzando il sistema operativo Linux Fedora e il web server NGINX;",
        },
        {
          label: "SOAP & SoapUI: ",
          text: "Implementazione e collaudo di servizi SOAP, utilizzando SoapUI per il testing e la validazione delle integrazioni;",
        },
        {
          label: "Web Scraping: ",
          text: "Realizzazione di script in PHP per l’estrazione automatizzata di dati da siti web;",
        },
        {
          label: "WebSockets: ",
          text: "Sviluppo di meccanismi di comunicazione in tempo reale tra client e server;",
        },
      ],
    },
    {
      title: "Experis Academy",
      name: "Java Developer",
      period: "Marzo 2024 - Maggio 2024",
      intro:
        "Percorso formativo della durata di 6 settimane, durante le quali ho avuto l'opportunità di approfondire i concetti fondamentali della programmazione orientata agli oggetti (OOP) utilizzando il linguaggio JAVA. Le lezioni teoriche, strutturate in modo da fornire una base solida sulle principali nozioni di OOP, sono state integrate da esercitazioni pratiche pomeridiane che ho svolto in autonomia, permettendomi di mettere in pratica quanto appreso e sviluppare una comprensione più profonda delle tematiche trattate. Il corso ha incluso anche attività di problem-solving e revisione del codice, utili per consolidare le competenze acquisite e per affrontare situazioni reali di sviluppo software, in particolare:",
      listHeading: "COMPETENZE",
      items: [
        {
          label: "Java: ",
          text: "Programmazione con Java SE 8",
        },
        {
          label: "OOP: ",
          text: "Principi di programmazione orientata agli oggetti",
        },
        {
          label: "JDK: ",
          text: "Ambiente di sviluppo Java (Java Development Kit)",
        },
        {
          label: "Maven: ",
          text: "Gestione delle dipendenze e automazione di build",
        },
      ],
    },
    {
      title: "Boolean",
      name: "Jr Full Stack Web Developer Trainee",
      period: "Agosto 2023 - Febbraio 2024",
      intro:
        "Esperienza formativa di 700 ore, caratterizzata da un forte approccio pratico, durante la quale ho studiato tecnologie sia dal lato Front-End che dal lato Back-End. Questo percorso mi ha permesso di sviluppare una solida mentalità da programmatore, affinando le mie capacità di problem-solving e approccio logico alla risoluzione delle sfide tecniche. Inoltre, ho avuto l'opportunità di collaborare attivamente in un team, partecipando allo sviluppo completo di un sito web, il che mi ha consentito di acquisire competenze non solo tecniche, ma anche relazionali, come la gestione del lavoro di squadra, la coordinazione e il rispetto delle scadenze. Grazie a questa esperienza, ho potuto migliorare la mia capacità di lavorare in modo efficace in un ambiente collaborativo e di affrontare progetti complessi in modo organizzato e orientato al risultato.",
      listHeading: "COMPETENZE",
      items: [
        {
          label: "HTML: ",
          text: "Linguaggio di markup per la creazione di pagine web",
        },
        {
          label: "CSS: ",
          text: "Stilizzazione e layout per il design di siti web",
        },
        {
          label: "JavaScript: ",
          text: "Linguaggio Front-End per interfacce utente dinamiche e reattive",
        },
        {
          label: "Vue.js: ",
          text: "Framework Front-End reattivo scritto in JavaScript",
        },
        {
          label: "PHP: ",
          text: "Linguaggio di programmazione server-side",
        },
        {
          label: "MySQL: ",
          text: "Database relazionale per la gestione dei dati",
        },
        {
          label: "Laravel: ",
          text: "Framework PHP per lo sviluppo web in MVC",
        },
        {
          label: "Git: ",
          text: "Sistema di controllo di versione per tracciare le modifiche al codice e lavorare in team",
        },
      ],
    },
  ],
  en: [
    {
      title: "Edalab S.R.L.",
      name: "Front-end / Mobile Developer",
      period: "March 2026 - Present",
      intro:
        "During this experience at Edalab, I gained experience in developing IoT solutions: I had the chance to step into this world by building interfaces for connected devices, working on products that range from web interfaces to mobile apps. I expanded my Front-end skills, in particular React and TypeScript, and started developing mobile apps with React Native, building applications for the Android operating system. Lately I have also been gaining experience as a Software Tester. The main skills I have used:",
      listHeading: "SKILLS",
      items: [
        {
          label: "ReactJS: ",
          text: "JavaScript library for building user interfaces from reusable components",
        },
        {
          label: "React Native: ",
          text: "Framework for building mobile apps (Android in particular) using React",
        },
        {
          label: "TypeScript: ",
          text: "Superset of JavaScript with static typing, to write safer and more maintainable code",
        },
        {
          label: "Tailwind: ",
          text: "Utility-first CSS framework to build responsive interfaces directly in the markup",
        },
      ],
    },
    {
      title: "Developer Trainee - Python",
      name: "Python Developer",
      period: "June 2025 - December 2025",
      intro:
        "Independent theoretical and practical study of the Python language and the FastAPI framework, covering syntax, object-oriented programming (OOP) and key concepts. I put what I learned into practice by building several desktop applications with Python and Tkinter, a REST API with FastAPI (CRUD operations) and TravelDiary, a travel diary built with React and FastAPI that integrates an AI chat for destination advice.",
      listHeading: "SKILLS",
      items: [
        {
          label: "Python: ",
          text: "Versatile and readable programming language, used for desktop applications, scripts and back-ends",
        },
        {
          label: "FastAPI: ",
          text: "Modern, fast Python framework for building REST APIs, with automatic data validation and built-in documentation",
        },
      ],
    },
    {
      title: "Validus S.R.L.",
      name: "ExtJS / CakePHP / PostgreSQL Developer",
      period: "December 2024 - May 2025",
      intro:
        "During my experience at Validus Srl I collaborated on the development of a simulated business management system for an IT company (case study) specialized in selling computers and accessories. The project let me put various software development skills into practice, on both the application and infrastructure side:",
      listHeading: "SKILLS",
      items: [
        {
          label: "ExtJS: ",
          text: "Design and development of interactive web interfaces with the Sencha ExtJS framework;",
        },
        {
          label: "CakePHP: ",
          text: "Implementation of server-side application logic through the CakePHP framework;",
        },
        {
          label: "PostgreSQL: ",
          text: "Management of relational databases, with particular attention to queries, optimization and data modeling;",
        },
        {
          label: "Linux & Nginx: ",
          text: "Configuration and management of the server environment, optimizing the Fedora Linux operating system and the NGINX web server;",
        },
        {
          label: "SOAP & SoapUI: ",
          text: "Implementation and testing of SOAP services, using SoapUI for testing and validating integrations;",
        },
        {
          label: "Web Scraping: ",
          text: "Creation of PHP scripts for automated data extraction from websites;",
        },
        {
          label: "WebSockets: ",
          text: "Development of real-time communication mechanisms between client and server;",
        },
      ],
    },
    {
      title: "Experis Academy",
      name: "Java Developer",
      period: "March 2024 - May 2024",
      intro:
        "6-week training program during which I had the opportunity to deepen the fundamental concepts of object-oriented programming (OOP) using the JAVA language. The theoretical lessons, structured to provide a solid foundation in the main OOP notions, were complemented by practical afternoon exercises that I carried out independently, allowing me to put what I learned into practice and develop a deeper understanding of the topics covered. The course also included problem-solving and code review activities, useful to consolidate the skills acquired and to face real software development situations, in particular:",
      listHeading: "SKILLS",
      items: [
        {
          label: "Java: ",
          text: "Programming with Java SE 8",
        },
        {
          label: "OOP: ",
          text: "Principles of object-oriented programming",
        },
        {
          label: "JDK: ",
          text: "Java development environment (Java Development Kit)",
        },
        {
          label: "Maven: ",
          text: "Dependency management and build automation",
        },
      ],
    },
    {
      title: "Boolean",
      name: "Jr Full Stack Web Developer Trainee",
      period: "August 2023 - February 2024",
      intro:
        "700-hour training experience with a strongly hands-on approach, during which I studied technologies on both the Front-End and Back-End sides. This path allowed me to develop a solid programmer mindset, sharpening my problem-solving skills and logical approach to technical challenges. I also had the opportunity to actively collaborate in a team, taking part in the complete development of a website, which allowed me to gain not only technical but also interpersonal skills, such as teamwork, coordination and meeting deadlines. Thanks to this experience, I improved my ability to work effectively in a collaborative environment and to tackle complex projects in an organized and results-oriented way.",
      listHeading: "SKILLS",
      items: [
        {
          label: "HTML: ",
          text: "Markup language for creating web pages",
        },
        {
          label: "CSS: ",
          text: "Styling and layout for website design",
        },
        {
          label: "JavaScript: ",
          text: "Front-End language for dynamic and reactive user interfaces",
        },
        {
          label: "Vue.js: ",
          text: "Reactive Front-End framework written in JavaScript",
        },
        {
          label: "PHP: ",
          text: "Server-side programming language",
        },
        {
          label: "MySQL: ",
          text: "Relational database for data management",
        },
        {
          label: "Laravel: ",
          text: "PHP framework for web development in MVC",
        },
        {
          label: "Git: ",
          text: "Version control system to track code changes and collaborate in a team",
        },
      ],
    },
  ],
};

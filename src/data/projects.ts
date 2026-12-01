import type { Localized } from "../i18n/types";

export type ProjectType = "FRONT-END" | "BACK-END" | "FULL-STACK";

export type Project = {
  id: number;
  title: string;
  image: string;
  description: Localized<string>;
  skills: string[];
  type: ProjectType;
  link_github: string;
  site?: string;
};

export const projectFilters: {
  value: ProjectType | "";
  label: Localized<string>;
}[] = [
  { value: "", label: { it: "Tutti", en: "All" } },
  { value: "FRONT-END", label: { it: "Front-End", en: "Front-End" } },
  { value: "BACK-END", label: { it: "Back-End", en: "Back-End" } },
  { value: "FULL-STACK", label: { it: "Full-Stack", en: "Full-Stack" } },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "TravelDiary",
    image: "/img/Traveldiary.png",
    description: {
      it: "Progetto di un diario di viaggio personale per chi ama viaggiare che consente di salvare e organizzare i propri viaggi, tappe ed esperienze personali. L’app integra un sistema di intelligenza artificiale basato su Google Gemini, con cui l’utente può interagire tramite chat per ricevere suggerimenti di viaggio personalizzati. Analizzando le preferenze e le esperienze passate, l’AI propone nuove destinazioni in linea con gli interessi dell’utente.",
      en: "Personal travel diary project for people who love to travel, which lets you save and organize your trips, stops and personal experiences. The app integrates an artificial intelligence system based on Google Gemini, which users can chat with to receive personalized travel suggestions. By analyzing the user's preferences and past experiences, the AI suggests new destinations in line with their interests.",
    },
    skills: ["REACT", "TAILWIND", "PYTHON", "FASTAPI", "MySQL", "GIT"],
    type: "FULL-STACK",
    link_github: "https://github.com/albertostizzoli/fastapi-react-travelapp",
  },
  {
    id: 2,
    title: "Weather App",
    image: "/img/WeatherApp.png",
    description: {
      it: "Progetto di una webapp per il Meteo sviluppata con React e Tailwind CSS, che usa le API di OpenWeather. Gli utenti cercano una città con autocompletamento e ricerche recenti, oppure usano la geolocalizzazione, e visualizzano il meteo attuale con consigli pratici (come quando portare l'ombrello), le previsioni ogni 3 ore e fino a 5 giorni, qualità dell'aria, durata del giorno e fase lunare. Un grafico interattivo permette di scegliere tra temperatura, umidità, vento e probabilità di pioggia, mentre una mappa meteo mostra pioggia, nuvole, temperatura e vento. È possibile salvare le città preferite con il meteo in miniatura, confrontarne fino a tre affiancate, condividere un riepilogo e passare tra °C e °F, italiano e inglese, modalità Light o Dark. L'interfaccia, in stile vetro, cambia colori, sfondo e animazioni (pioggia, neve, icone animate) in base al meteo e al momento della giornata. Funziona anche come PWA installabile, mostrando gli ultimi dati salvati offline, ed è completamente responsive.",
      en: "Weather web app built with React and Tailwind CSS, using the OpenWeather API. Users search for a city with autocomplete and recent searches, or use geolocation, and see current weather with practical tips (such as when to bring an umbrella), forecasts every 3 hours up to 5 days, air quality, day length and moon phase. An interactive chart lets them switch between temperature, humidity, wind and rain probability, while a weather map shows rain, clouds, temperature and wind. They can save favorite cities with a mini weather preview, compare up to three side by side, share a summary and switch between °C and °F, Italian and English, Light or Dark mode. The glass-style interface changes colors, background and animations (rain, snow, animated icons) based on the weather and time of day. It also works as an installable PWA, showing the last saved data offline, and is fully responsive.",
    },
    skills: ["REACT", "TAILWIND", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/react-weatherapp",
    site: "https://weatherappalbertostizzoli.netlify.app/",
  },
  {
    id: 3,
    title: "Restaurant",
    image: "/img/Restaurant.png",
    description: {
      it: "Sito web di un ristorante, sviluppato con React e Bootstrap. È composto da più pagine (Home, Chi siamo, Menù, Prenota e Contatti) e disponibili in italiano e in inglese. Il menù comprende 96 piatti suddivisi in sette categorie (Primi, Secondi, Hamburger, Pizze, Desserts, Caffè e Bevande), con ricerca per nome o ingrediente, filtri dietetici (vegetariano, vegano, piccante, senza glutine, senza lattosio) e una scheda di dettaglio con ingredienti e allergeni. Gli utenti possono aggiungere i piatti a un carrello e confermare un ordine, prenotare un tavolo con un modulo che controlla giorni e orari di apertura, leggere e scrivere recensioni e sfogliare una galleria fotografica.",
      en: "Website for a restaurant, built with React and Bootstrap. It is made up of several pages (Home, About us, Menu, Book and Contact) and available in Italian and English. The menu includes 96 dishes divided into seven categories (First Courses, Main Courses, Burgers, Pizzas, Desserts, Coffee and Drinks), with search by name or ingredient, dietary filters (vegetarian, vegan, spicy, gluten-free, lactose-free) and a detail view with ingredients and allergens. Users can add dishes to a cart and confirm an order, book a table with a form that checks opening days and hours, read and write reviews and browse a photo gallery.",
    },
    skills: ["REACT", "BOOTSTRAP", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/react-restaurant",
    site: "https://ristorantelabrace.netlify.app",
  },
  {
    id: 4,
    title: "BDoctors",
    image: "/img/BDoctors.png",
    description: {
      it: "Progetto finale del corso Boolean, realizzato in team, che consiste nella creazione di un sito web completo con una dashboard per i medici. La piattaforma permette ai medici di registrarsi, gestire e sponsorizzare il proprio profilo. La home page consente ai visitatori di cercare medici in base a specializzazione, voti e numero di recensioni, offrendo dettagli completi sui professionisti. Gli utenti possono lasciare recensioni e contattare i medici tramite un modulo che invia messaggi email per fissare appuntamenti e consultazioni. Ho contribuito lavorando sul layout del sito, migliorando l'usabilità e la reattività dell'interfaccia, e sul database, per garantire un'efficace gestione delle informazioni degli utenti e dei medici. Il progetto sfrutta Vue.js per la gestione dinamica dell'interfaccia utente, Laravel per il backend e MySQL per l'archiviazione dei dati.",
      en: "Final project of the Boolean course, built as a team, consisting of a complete website with a dashboard for doctors. The platform allows doctors to sign up, manage and sponsor their profile. The home page lets visitors search for doctors by specialization, ratings and number of reviews, offering full details about the professionals. Users can leave reviews and contact doctors through a form that sends email messages to arrange appointments and consultations. I contributed by working on the site layout, improving the usability and responsiveness of the interface, and on the database, to ensure effective management of user and doctor information. The project uses Vue.js for dynamic management of the user interface, Laravel for the backend and MySQL for data storage.",
    },
    skills: ["VUE", "BOOSTRAP", "SASS", "LARAVEL", "MySQL", "GIT"],
    type: "FULL-STACK",
    link_github: "https://github.com/albertostizzoli/vue-bdoctors",
  },
  {
    id: 5,
    title: "Squiddy Game",
    image: "/img/Squiddygame.jpg",
    description: {
      it: "Progetto di squadra per la realizzazione di un gioco fantasy RPG sviluppato utilizzando Vue.js, Laravel e MySQL. Il gioco consente agli utenti di scegliere un personaggio con arma e classe tramite un'interfaccia semplice e intuitiva, per poi partecipare a combattimenti a turni all'interno di un'arena. Gli utenti possono personalizzare i propri personaggi e affrontare sfide dinamiche. Ho contribuito lavorando sul layout del sito, migliorando l'esperienza utente con un design responsivo e facile da navigare, e sulla gestione del database per garantire un'archiviazione efficace delle informazioni sui personaggi e dei risultati delle battaglie. Il progetto sfrutta Vue.js per un'interfaccia reattiva, Laravel per il backend e MySQL per il database, offrendo un'esperienza di gioco coinvolgente.",
      en: "Team project to build a fantasy RPG game developed with Vue.js, Laravel and MySQL. The game lets users choose a character with a weapon and class through a simple, intuitive interface, then take part in turn-based fights inside an arena. Users can customize their characters and face dynamic challenges. I contributed by working on the site layout, improving the user experience with a responsive, easy-to-navigate design, and on database management to ensure effective storage of character information and battle results. The project uses Vue.js for a reactive interface, Laravel for the backend and MySQL for the database, delivering an engaging gaming experience.",
    },
    skills: ["VUE", "BOOTSTRAP", "SASS", "LARAVEL", "MySQL", "GIT"],
    type: "FULL-STACK",
    link_github: "https://github.com/albertostizzoli/vite-team-5",
  },
  {
    id: 6,
    title: "Laravel Comics",
    image: "/img/Laravelcomics.png",
    description: {
      it: "Laravel Comics è un negozio online di fumetti dedicato ai titoli DC Comics, sviluppato utilizzando Laravel e MySQL. Gli utenti possono visualizzare i fumetti più cercati, e cliccando su un fumetto, possono modificarne il nome, il prezzo e altre informazioni, o eliminarlo dal catalogo. Il sistema permette anche di aggiungere nuovi fumetti al catalogo, consentendo agli amministratori di gestire facilmente i contenuti. Il progetto sfrutta Laravel per la gestione delle operazioni backend e MySQL per il database, offrendo un'esperienza utente semplice ed efficiente.",
      en: "Laravel Comics is an online store of comics dedicated to DC Comics titles, built with Laravel and MySQL. Users can view the most searched comics, and by clicking on a comic they can edit its name, price and other information, or delete it from the catalog. The system also allows adding new comics to the catalog, letting administrators manage content easily. The project uses Laravel for backend operations and MySQL for the database, offering a simple and efficient user experience.",
    },
    skills: ["LARAVEL", "MySQL", "GIT"],
    type: "BACK-END",
    link_github: "https://github.com/albertostizzoli/laravel-comics-2",
  },
  {
    id: 7,
    title: "EduPrime",
    image: "/img/Eduprime.jpg",
    description: {
      it: "Replica della parte grafica del sito EduPrime, un portale di iscrizione universitaria, sviluppata utilizzando Vue.js come parte del progetto MidTerm durante il corso di Boolean. Il progetto si concentra sulla creazione di un'interfaccia utente moderna e responsiva, che simula l'esperienza di navigazione e iscrizione al portale, mantenendo un design pulito e intuitivo. Grazie all'uso di Vue.js, il progetto offre una gestione dinamica e interattiva degli elementi dell'interfaccia, migliorando l'esperienza dell'utente con un layout fluido e facilmente adattabile a diversi dispositivi.",
      en: "Replica of the graphical part of the EduPrime website, a university enrollment portal, built with Vue.js as part of the MidTerm project during the Boolean course. The project focuses on creating a modern, responsive user interface that simulates the browsing and enrollment experience of the portal, keeping a clean and intuitive design. Thanks to Vue.js, the project offers dynamic and interactive management of interface elements, improving the user experience with a fluid layout that adapts easily to different devices.",
    },
    skills: ["VUE", "BOOTSTRAP", "SASS", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/proj-html-vuejs",
    site: "https://eduprimealbertostizzoli.netlify.app/",
  },
  {
    id: 8,
    title: "Boolflix",
    image: "/img/Boolflix.png",
    description: {
      it: "Boolflix è un clone di Netflix per scoprire film e serie TV, sviluppato con Vue.js e alimentato dalle API di The Movie DB. La home mostra un carosello dei titoli del momento e righe scorrevoli per tendenze e generi; cliccando su una locandina si apre una scheda con trailer, cast e titoli simili. Si può cercare mentre si scrive, filtrare per genere e lingua e salvare i preferiti in una lista personale, scegliendo tra più profili, anche per bambini.",
      en: "Boolflix is a Netflix clone for discovering movies and TV series, built with Vue.js and powered by The Movie DB APIs. The home page shows a carousel of current titles and scrollable rows for trends and genres; clicking a poster opens a detail view with trailer, cast and similar titles. Users can search as they type, filter by genre and language and save favorites to a personal list, choosing between multiple profiles, including a kids profile.",
    },
    skills: ["VUE", "BOOTSTRAP", "SASS", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/vite-boolflix",
    site: "https://boolflixalbertostizzoli.netlify.app/",
  },
  {
    id: 9,
    title: "Boolzapp",
    image: "/img/Boolzapp.png",
    description: {
      it: "Boolzapp è una replica di WhatsApp Web, sviluppata con HTML, CSS e Vue.js, che simula un'applicazione di messaggistica. Si può scegliere un contatto, scrivere messaggi e ricevere risposte pertinenti generate da un motore di regole locale, con una personalità diversa per ogni contatto e la memoria dell'argomento appena trattato. Si possono rispondere, modificare ed eliminare i messaggi, cercare tra le conversazioni e dentro una chat, inserire emoji e vedere spunte di lettura, contatori dei non letti e separatori di giorno. L'interfaccia è responsive, con una vista a colonna singola su mobile come nell'app vera, e offre un tema scuro, le notifiche desktop e il salvataggio automatico delle chat nel browser. Vue.js gestisce in modo reattivo lo stato dell'interfaccia, per un'esperienza fluida.",
      en: "Boolzapp is a replica of WhatsApp Web, built with HTML, CSS and Vue.js, that simulates a messaging application. You can pick a contact, write messages and get relevant replies from a local rule-based engine, with a different personality for each contact and memory of the topic just discussed. You can reply to, edit and delete messages, search across conversations and inside a chat, insert emoji and see read receipts, unread counters and day separators. The interface is responsive, with a single-column view on mobile just like the real app, and offers a dark theme, desktop notifications and automatic saving of chats in the browser. Vue.js reactively manages the state of the interface for a smooth experience.",
    },
    skills: ["HTML", "CSS", "BOOTSTRAP", "VUE", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/vue-boolzapp",
    site: "https://boolzappalbertostizzoli.netlify.app/",
  },
  {
    id: 10,
    title: "Campo Minato",
    image: "/img/Campominato.jpg",
    description: {
      it: "Campo Minato è una versione interattiva del classico gioco di Windows, sviluppata con HTML, CSS e JavaScript puro. Il giocatore deve scoprire tutte le celle sicure di una griglia senza far esplodere le bombe nascoste. Ogni cella indica quante bombe ha attorno, si possono segnare le celle sospette con le bandierine e il primo click è sempre sicuro. Sei livelli di difficoltà, da 6×6 a 15×15, cambiano la dimensione della griglia e il numero di bombe. Il miglior tempo di ogni livello viene salvato nel browser. L'interfaccia scura con sfondo in pixel art e gli effetti sonori si adattano a ogni schermo.",
      en: "Campo Minato (Minesweeper) is an interactive version of the classic Windows game, built with plain HTML, CSS and JavaScript. The player has to uncover every safe cell on a grid without setting off the hidden bombs. Each cell shows how many bombs surround it, suspicious cells can be marked with flags, and the first click is always safe. Six difficulty levels, from 6×6 to 15×15, change the grid size and the number of bombs. The best time for each level is saved in the browser. The dark interface with a pixel art background and the sound effects adapt to any screen.",
    },
    skills: ["HTML", "CSS", "BOOTSTRAP", "JAVASCRIPT", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/js-campominato-dom",
    site: "https://campominatoalbertostizzoli.netlify.app/",
  },
  {
    id: 11,
    title: "Spotify",
    image: "/img/Spotify.jpg",
    description: {
      it: "Replica fedele di Spotify, progettata con un'interfaccia grafica accurata e responsive, che si adatta perfettamente a qualsiasi dispositivo, sia desktop che mobile. Utilizzando esclusivamente HTML e CSS, il progetto è ottimizzato per garantire un'esperienza utente fluida e dinamica, con particolare attenzione al design e alla facilità di navigazione. L'interfaccia è pensata per gli appassionati di musica e tecnologia, offrendo un aspetto visivo curato e compatibile con diverse risoluzioni di schermo, senza rinunciare alla semplicità e all'efficacia delle tecnologie di base.",
      en: "Faithful replica of Spotify, designed with an accurate, responsive graphical interface that adapts perfectly to any device, both desktop and mobile. Using only HTML and CSS, the project is optimized to ensure a smooth, dynamic user experience, with particular attention to design and ease of navigation. The interface is designed for music and technology enthusiasts, offering a polished look compatible with different screen resolutions, without giving up the simplicity and effectiveness of basic technologies.",
    },
    skills: ["HTML", "CSS", "GIT"],
    type: "FRONT-END",
    link_github: "https://github.com/albertostizzoli/html-css-spotifyweb",
    site: "https://spotifyalbertostizzoli.netlify.app/",
  },
];

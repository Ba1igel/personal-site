import type { Dict } from "./types";

export const en: Dict = {
  langName: "English",
  langShort: "ENG",
  siteName: "Baigel Chinaliyev",
  meta: {
    home: {
      title: "Baigel Chinaliyev — Information Systems student at KBTU",
      description:
        "Personal website of Baigel Chinaliyev: third-year Information Systems student at KBTU, backend developer in Go and two-time Kazakhstan streetball champion.",
    },
    education: {
      title: "Education — KBTU, School No. 48 in Taraz, subjects",
      description: "Information Systems at KBTU, School No. 48 named after Turar Ryskulov in Taraz, and the university subjects I have studied.",
    },
    projects: {
      title: "Projects — Go services, bots and tools",
      description: "Public projects of Baigel Chinaliyev on GitHub: Go microservices, a URL shortener, AI tools and Telegram bots.",
    },
    life: {
      title: "Beyond code — streetball, basketball and blog",
      description: "Candidate Master of Sports in streetball, two-time champion of Kazakhstan, six years of basketball and a lifestyle blog.",
    },
    contact: {
      title: "Contact and privacy",
      description: "How to contact Baigel Chinaliyev: Telegram, GitHub or the message form. Short privacy statement of this website.",
    },
    notFound: {
      title: "Page not found",
      description: "This page does not exist on the website of Baigel Chinaliyev.",
    },
  },
  nav: {
    home: "Home",
    education: "Education",
    projects: "Projects",
    life: "Beyond code",
    contact: "Contact",
  },
  ui: {
    skipToContent: "Skip to main content",
    primaryNav: "Main navigation",
    languageNav: "Choose language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    opensInNewTab: "opens in a new tab",
    viewOnGitHub: "View on GitHub",
    teamProject: "Team project",
    inProgress: "In progress",
    lastUpdated: "Last updated: December 2026",
    footerBuilt: "Built with React and HeroUI, hosted on InfinityFree.",
    privacyLink: "Privacy",
    sourceCode: "Source code",
    photoPrev: "Previous photo",
    photoNext: "Next photo",
    photoClose: "Close photo",
    photoCount: "Photo {n} of {total}",
  },
  home: {
    greeting: "Hi, I'm",
    name: "Baigel Chinaliyev",
    role: "Information Systems student at KBTU · backend developer (Go) · streetball player",
    intro:
      "I am a third-year student at Kazakh-British Technical University. I build backend services in Go, play streetball at the level of Candidate Master of Sports, and my next goal in IT is machine learning, specifically computer vision.",
    ctaProjects: "See my projects",
    ctaContact: "Contact me",
    portraitAlt: "Baigel Chinaliyev",
    factsTitle: "In short",
    facts: [
      { value: "3rd year", label: "Information Systems at KBTU" },
      { value: "8", label: "projects with open source code" },
      { value: "2×", label: "champion of Kazakhstan in streetball" },
      { value: "6 years", label: "of basketball" },
    ],
    exploreTitle: "On this site",
    explore: {
      education: "KBTU, my school in Taraz and the subjects I have studied.",
      projects: "Backend services, AI tools and bots from my GitHub.",
      life: "Streetball, basketball and my lifestyle blog.",
      contact: "Write to me on Telegram or leave a message.",
    },
    plansTitle: "What's next",
    plansIntro: "My plans for the coming years:",
    plans: [
      {
        title: "A career in IT",
        text: "Grow as a software engineer and keep building backend systems that real people use.",
      },
      {
        title: "Machine learning: computer vision",
        text: "Try machine learning, starting with computer vision: how models find and recognise objects in images and video.",
      },
      {
        title: "Finish my degree",
        text: "Complete the Information Systems programme at KBTU and use each course project to learn something new.",
      },
    ],
  },
  education: {
    title: "Education",
    intro: "Where I study now, where I came from, and what I have learned so far.",
    timelineTitle: "Path",
    university: {
      period: "2024 — now",
      name: "Kazakh-British Technical University (KBTU), Almaty",
      program: "Bachelor's programme in Information Systems · 3rd year",
      text: "The programme combines programming, algorithms, databases, networks and software engineering. Most of my course work is public on GitHub.",
    },
    school: {
      period: "Graduated in 2024",
      name: "School No. 48 named after Turar Ryskulov, Taraz",
      text: "I finished school in my home city, Taraz, and entered KBTU the same year.",
    },
    subjectsTitle: "Subjects",
    subjectsIntro: "Subjects of my speciality. Grades are private and are not published here.",
    subjectsNowTitle: "This semester · 5th semester",
    subjectsDoneTitle: "Completed",
    subjects: {
      programming1: {
        name: "Programming I",
        text: "My first programming course: variables, conditions, loops, functions and basic data structures, practised in weekly labs.",
      },
      programming2: {
        name: "Programming II",
        text: "The continuation of Programming I: larger programs split into modules, working with files and an object-oriented style.",
      },
      ads: {
        name: "Algorithms and Data Structures",
        text: "Sorting, stacks, queues, linked lists, trees and graphs, with complexity analysis. My lab solutions are written in C++.",
      },
      databases: {
        name: "Databases",
        text: "Relational data modelling, SQL queries, normalisation and transactions.",
      },
      networks: {
        name: "Computer Networks",
        text: "OSI and TCP/IP models, IP addressing and subnetting, switching and routing, practised in Cisco Packet Tracer.",
      },
      web: {
        name: "Web Programming",
        text: "HTML, CSS and JavaScript for building web pages. My lab work is in a public repository.",
      },
      cloud: {
        name: "Cloud Computing",
        text: "Cloud service models and big-data workloads. My course portfolio analyses an AI and cloud transformation case.",
      },
      softwareEngineering: {
        name: "Software Engineering",
        text: "Requirements, design, testing and deployment. This website is my individual project for the course.",
      },
      basicsIS: {
        name: "Basics of Information Systems",
        text: "What an information system is, which parts it is made of and how it supports the work of an organisation.",
      },
      businessIS: {
        name: "Fundamentals of Business for Information Systems",
        text: "How a business works and how IT solutions connect to its processes and goals.",
      },
      cybersecurity: {
        name: "Cyber Security Fundamentals",
        text: "Threats and vulnerabilities, cryptography, authentication and network protection.",
      },
      devops: {
        name: "DevOps (elective)",
        text: "Building, testing and shipping code: containers, CI/CD pipelines and infrastructure automation.",
      },
      oop: {
        name: "Object-Oriented Programming and Design",
        text: "Classes, inheritance, polymorphism, interfaces and design principles for code that is easy to change.",
      },
      discrete: {
        name: "Discrete Structures",
        text: "Logic, sets, combinatorics, relations and graphs: the maths behind algorithms.",
      },
      computerArchitecture: {
        name: "Computer Architecture",
        text: "How a computer works inside: data representation, the processor, memory and assembly language.",
      },
      statistics: {
        name: "Statistics",
        text: "Probability, distributions, hypothesis testing and data analysis.",
      },
    },
    courseworkTitle: "Coursework on GitHub",
    courseworkText: "Labs for some of these subjects are public: the link on a card opens the repository.",
    languagesTitle: "Languages",
    languages: [
      { name: "English", level: "B2", note: "Upper-intermediate" },
      { name: "Chinese", level: "A1", note: "Learning now, university elective" },
    ],
  },
  projects: {
    title: "Projects",
    intro: "Things I have built, all with public source code. Descriptions match what is in each repository.",
    skillsTitle: "Tools I use",
    items: {
      lms: {
        title: "LMS System",
        text: "A learning management backend split into two Go services: one for courses, chapters, lessons and attachments, one for users with JWT authentication. PostgreSQL migrations, Swagger documentation, Docker Compose and unit tests with mocks.",
      },
      shortener: {
        title: "URL Shortener",
        text: "A Go service that turns long links into short Base62 codes. PostgreSQL stores the links and Redis caches them; the whole service runs in Docker.",
      },
      agro: {
        title: "Agro subsidy scoring",
        text: "A Go orchestrator with a worker pool and Kafka that passes agricultural subsidy requests to a Python machine-learning scoring service. nginx and Docker Compose connect the parts.",
      },
      medbase: {
        title: "MedBase — hospital ward system",
        text: "Team project: an information system for one hospital ward that covers bed management and nurse alerts with escalation. I work on its React interface.",
      },
      copywriter: {
        title: "AI Copywriter",
        text: "A Streamlit app that writes product descriptions for Instagram, Kaspi and websites from a product photo, using an OpenAI vision model.",
      },
      paintBot: {
        title: "Paint store Telegram assistant",
        text: "A Telegram bot that answers customer questions from a prepared knowledge base through the Gemini API and suggests paint colours with a swatch image.",
      },
      expenses: {
        title: "Expense Tracker",
        text: "A command-line tool for monthly expenses in tenge with category limits and CSV export. Tested with pytest and checked with ruff and mypy.",
      },
      roomChecker: {
        title: "Smart Campus Room Checker",
        text: "A small web app that shows whether a (fictional) room is free at the chosen time. It has no dependencies; acceptance tests run on the Node test runner.",
      },
    },
    note: "All repositories are public. Links open GitHub in a new tab.",
  },
  life: {
    title: "Beyond code",
    intro: "Sport has been a big part of my life for years, and it taught me discipline that helps in programming too.",
    sportTitle: "Streetball and basketball",
    achievements: [
      {
        value: "CMS",
        title: "Candidate Master of Sports",
        text: "Sports title in streetball (3×3 basketball).",
      },
      {
        value: "2×",
        title: "Champion of Kazakhstan",
        text: "I have won the national streetball championship twice.",
      },
      {
        value: "Taraz",
        title: "Taraz city team",
        text: "I played basketball for the Taraz city team and trained at a sports school.",
      },
      {
        value: "6",
        title: "Years of basketball",
        text: "Six years of regular basketball training.",
      },
    ],
    blogTitle: "Lifestyle blog",
    blogText: "I also run a lifestyle blog. It is personal, so the link is not published on this professional page; ask me on Telegram if you are interested.",
    codeTitle: "Writing code",
    codeText: "When I am not on the court, I write code. Go is the language I use most: most of my backend projects are written in it.",
    galleryTitle: "Photos",
    galleryIntro: "Moments from the court and from everyday life.",
    galleryTabs: { basketball: "Basketball", life: "Life" },
    captions: {
      "bask-01-jump-shot": "Jump shot at home in the Taraz #6 jersey",
      "bask-02-taraz-team": "Team photo of the Taraz squad",
      "bask-03-gymnasiad-2022": "11th Summer School Games of Kazakhstan, basketball, June 2022",
      "bask-04-mvp": "Diploma “Best player of the tournament” and the cup",
      "bask-05-indoor-game": "Game in an indoor hall",
      "bask-06-outdoor-game": "Outdoor game on a summer court",
      "bask-07-streetball-court": "Streetball court during a game",
      "life-01-whiteboard": "Solving problems at the whiteboard",
      "life-02-night-code": "Late-night coding",
      "life-03-mountains": "Hiking in the mountains",
      "life-04-ski-resort": "At a ski resort",
      "life-05-slope": "On the slope with skis",
      "life-06-climbing": "Climbing gym",
      "life-07-cat": "A cat on my lap",
      "life-08-childhood": "As a child",
      "life-09-batman": "As a child, in a Batman costume",
    },
  },
  contact: {
    title: "Contact",
    intro: "The fastest way to reach me is Telegram. You can also leave a message with the form below; only I can read it.",
    channelsTitle: "Channels",
    telegramText: "Messages and questions",
    githubText: "Code and projects",
    formTitle: "Leave a message",
    formIntro: "Fields marked with * are required.",
    fields: {
      name: "Your name",
      reply: "How to reply",
      replyHint: "Optional: your Telegram username or email, if you want an answer.",
      message: "Message",
      messageHint: "From 10 to 1000 characters.",
    },
    submit: "Send message",
    sending: "Sending…",
    success: "Thank you! Your message has been delivered.",
    failure: "The message could not be sent. Please try again later or write to me on Telegram.",
    rateLimited: "Too many messages in a short time. Please wait a few minutes or write to me on Telegram.",
    errors: {
      nameRequired: "Please enter your name.",
      nameTooLong: "The name must be at most 60 characters.",
      replyTooLong: "This field must be at most 80 characters.",
      messageTooShort: "The message must be at least 10 characters.",
      messageTooLong: "The message must be at most 1000 characters.",
    },
    privacyTitle: "Privacy",
    privacy: [
      "This site has no analytics, advertising or trackers of its own. The language you choose is remembered only in your browser's local storage.",
      "Messages from the form are kept on the hosting server in a closed folder. Only I read them, and I delete them within 30 days. Your IP address is not saved. To block spam, a one-way code made from it is used only for the current 10-minute period; after that it cannot be linked to you, and it is deleted with the next request to the form.",
      "The hosting provider, InfinityFree, may set a technical cookie to protect the site from bots and keeps its own server logs.",
      "I do not publish my phone number, home address, grades, documents or personal identifiers.",
    ],
  },
  notFound: {
    title: "Page not found",
    text: "There is no page at this address. It may have moved, or the link may contain a typo.",
    back: "Go to the home page",
  },
};

import type { LinkKind, ProjectId } from '../data/projects';

interface ProjectCopy {
  tagline: string;
  period: string;
  team: string;
  overview: string;
  metric?: string;
  work: string[];
  shot?: string;
}

export interface Copy {
  name: string;
  title: string;
  skip: string;
  nav: string[];
  a11y: { mainNav: string; toDark: string; toLight: string; toOther: string; openMenu: string; closeMenu: string; close: string };
  view: string;
  hero: { status: string; greeting: string; intro: string; projects: string; cv: string };
  code: { aboutFile: string; hobbyFile: string; born: string; based: string; school: string; english: string; openTo: string; sports: string[]; games: string[]; other: string[] };
  about: { title: string; portrait: string; text: string[]; facts: string[] };
  skills: { title: string; groups: { title: string; note: string }[]; names?: Record<string, string> };
  projects: {
    title: string;
    filterLabel: string;
    filters: [string, string, string];
    shown: (n: number) => string;
    role: string;
    team: string;
    when: string;
    work: string;
    stack: string;
    noLinks: string;
    links: Record<LinkKind, string>;
    items: Record<ProjectId, ProjectCopy>;
  };
  experience: { title: string; items: { period: string; title: string; place: string; text: string }[] };
  cv: { title: string; text: string; points: string[]; open: string; download: string; page: (n: number) => string };
  contact: {
    title: string;
    text: string;
    copy: string;
    copied: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    hint: string;
    subject: (name: string) => string;
    doneTitle: string;
    doneText: string;
    again: string;
  };
  footer: { place: string; top: string };
}

export const en: Copy = {
  name: 'Chau Phi Truong',
  title: 'Chau Phi Truong | Software Engineer',
  skip: 'Skip to content',
  nav: ['About', 'Projects', 'Skills', 'Experience', 'CV', 'Contact'],
  a11y: {
    mainNav: 'Main',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
    toOther: 'Chuyển sang tiếng Việt',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    close: 'Close',
  },
  view: 'View',
  hero: {
    status: 'Available for work',
    greeting: 'I’m Truong, a',
    intro: 'I write software for the web, from the screens people use to the APIs and database queries behind them.',
    projects: 'View projects',
    cv: 'View my CV',
  },
  code: {
    aboutFile: 'AboutMe.tsx',
    hobbyFile: 'Hobbies.tsx',
    born: '19 August 2003',
    based: 'Ho Chi Minh City',
    school: 'FPT University',
    english: 'Working proficiency',
    openTo: 'Fresher roles',
    sports: ['Football', 'Gym', 'Swimming', 'Badminton', 'Running'],
    games: ['Sports games', 'Team games', 'Puzzle games'],
    other: ['Reading books', 'Exploring interesting things'],
  },
  about: {
    title: 'About',
    portrait: 'Portrait of Chau Phi Truong',
    text: [
      'I’ve worked on five products with real workflows behind them: scoring a talk, tracking parts across service centres, planning English lessons, getting a claim approved, and helping a nail salon show its services and prices.',
      'React and TypeScript are what I use most. I also work in Node.js and Express.js, integrate APIs and tune database queries, so I can follow a problem from the screen to the server.',
      'I’m looking for a fresher position where I can contribute to real products and keep learning on the job. My goal is to become a full-stack engineer.',
    ],
    facts: ['projects built', 'screens and interfaces', 'teams of five'],
  },
  skills: {
    title: 'Skills',
    groups: [
      { title: 'Interface', note: 'Where I spend most of my time' },
      { title: 'Server and data', note: 'What sits behind the screens' },
      { title: 'AI and workflow', note: 'In the product and in how I work' },
    ],
  },
  projects: {
    title: 'Projects',
    filterLabel: 'Filter projects',
    filters: ['All', 'AI', 'Full-stack'],
    shown: (n) => `${n} projects shown`,
    role: 'Role',
    team: 'Team',
    when: 'When',
    work: 'What I did',
    stack: 'Built with',
    noLinks: 'Outsourced project, with no public code or demo.',
    links: { site: 'Visit website', demo: 'Live demo', code: 'GitHub', frontend: 'Frontend code', backend: 'Backend code' },
    items: {
      lavish: {
        tagline: 'A website for a nail salon in Stockton, California.',
        period: 'Apr 2026',
        team: 'Solo project',
        overview: 'Lavish Nails & Spa needed one place where clients can check services, prices and opening hours before they call. I built the site in English and Vietnamese, and it is live on the salon’s own domain.',
        shot: 'Lavish Nails & Spa home page with the salon storefront, phone number and recent nail sets',
        work: [
          'Built the home page and four service pages, responsive, with light and dark themes and two languages.',
          'Kept the whole service menu in one typed file, so a price is changed once and updates everywhere.',
          'Showed whether the salon is open right now, using California time wherever the visitor is.',
          'Loaded service pages only when opened and work clips only when they come into view, with media served by Cloudinary.',
          'Added page titles, a sitemap and business data for search engines, and tests for opening hours and prices.',
        ],
      },
      orator: {
        tagline: 'AI feedback for people who present.',
        period: 'Jan 2026 to Apr 2026',
        team: 'Team of 5',
        overview: 'OratorAI analyses how someone presents and returns feedback they can act on. I built the interface that turns continuous analysis data into readable scores and charts.',
        metric: 'responsive screens',
        shot: 'OratorAI landing page introducing AI feedback for presentations',
        work: [
          'Built 10+ responsive screens and a set of reusable UI components.',
          'Built 5+ real-time dashboards and visualization modules for speech analysis, confidence scores and performance metrics.',
          'Connected the frontend to backend microservices and asynchronous workflows through AWS SQS.',
          'Optimized state management and rendering for continuous data streams.',
          'Worked with the backend and AI teams on Node.js and MySQL services and on presenting AI-generated feedback.',
        ],
      },
      evcare: {
        tagline: 'Electric vehicle maintenance, run across many branches.',
        period: 'Sep 2025 to Nov 2025',
        team: 'Team of 5',
        overview: 'EVCare helps service centres manage staff, jobs and parts across branches. I built the management interfaces, including an inventory module that uses Gemini to surface unusual stock patterns.',
        metric: 'management interfaces',
        shot: 'EVCare landing page for booking electric vehicle maintenance, with a dashboard and a map on a phone',
        work: [
          'Built 8+ interfaces for staff management, task assignment, service tracking and maintenance workflows.',
          'Built inventory modules with real-time stock monitoring and notifications.',
          'Integrated Gemini-powered analysis to identify stock anomalies and inventory trends.',
          'Integrated Node.js and MongoDB APIs, using Postman to test, validate and debug endpoints.',
          'Used Firebase for authentication and tuned the interface for daily work across branches.',
        ],
      },
      quizlingo: {
        tagline: 'English lessons that adapt to the learner.',
        period: 'May 2025 to Jul 2025',
        team: 'Team of 5',
        overview: 'Quizlingo gives each learner a personal path through English. I built the learning pages and connected them to OpenAI-driven recommendations.',
        metric: 'learning pages',
        shot: 'Quizlingo landing page with a blue penguin mascot next to short introductions in Vietnamese',
        work: [
          'Built 15+ responsive learning pages and reusable UI components.',
          'Implemented state management and navigation with Redux Toolkit and React Router.',
          'Integrated OpenAI features for personalized recommendations and adaptive learning paths.',
          'Implemented Firebase Authentication and Google reCAPTCHA for secure login and abuse prevention.',
          'Integrated multiple RESTful APIs with the backend services.',
        ],
      },
      claim: {
        tagline: 'From claim submission to approval, in one system.',
        period: 'Jan 2025 to May 2025',
        team: 'FPT Software Academy',
        overview: 'A claim management system built for an outsourced project at FPT Software Academy. It covers the full life of a claim: submission, tracking and approval.',
        work: [
          'Developed and maintained the system with React on the frontend and Express.js on the backend.',
          'Built responsive interfaces and integrated RESTful APIs for submission, tracking and approval.',
          'Optimized database queries and backend performance to improve response time and handle concurrent requests.',
        ],
      },
    },
  },
  experience: {
    title: 'Experience',
    items: [
      { period: 'Jan 2026 to Apr 2026', title: 'Frontend Developer', place: 'OratorAI', text: 'Real-time dashboards and AI feedback for a presentation coaching platform.' },
      { period: 'Sep 2025 to Nov 2025', title: 'Frontend Developer', place: 'EVCare', text: 'Operations and inventory interfaces for a multi-branch maintenance platform.' },
      { period: 'May 2025 to Jul 2025', title: 'Frontend-focused Fullstack Developer', place: 'Quizlingo', text: 'Learning pages, secure login and personalized paths for an English platform.' },
      { period: 'Jan 2025 to May 2025', title: 'Frontend Developer', place: 'FPT Software Academy, F-Town 1', text: 'Claim Request system with React, Express.js and PostgreSQL.' },
      { period: 'Sep 2021 to May 2026', title: 'Software Engineering', place: 'FPT University, Ho Chi Minh City', text: 'Education.' },
    ],
  },
  cv: {
    title: 'My CV',
    text: 'The full picture on two pages: experience, tech stack, education and links.',
    points: ['2 pages', 'PDF', 'English'],
    open: 'Read it here',
    download: 'Download PDF',
    page: (n) => `CV of Chau Phi Truong, page ${n}`,
  },
  contact: {
    title: 'Have a role or a project in mind?',
    text: 'Tell me what you’re building and where a software engineer would help.',
    copy: 'Copy email address',
    copied: 'Email copied',
    name: 'Your name',
    email: 'Email address',
    message: 'What would you like to talk about?',
    submit: 'Draft email',
    hint: 'Opens in your mail app, ready to send.',
    subject: (name) => `Portfolio enquiry from ${name}`,
    doneTitle: 'Your email draft is ready',
    doneText: 'Press send in your mail app to deliver it. If nothing opened, write to',
    again: 'Write another',
  },
  footer: { place: 'Ho Chi Minh City, Vietnam', top: 'Back to top' },
};

export type Category = 'AI' | 'Full-stack';
export type ProjectId = 'lavish' | 'orator' | 'evcare' | 'quizlingo' | 'claim';
export type LinkKind = 'site' | 'demo' | 'code' | 'frontend' | 'backend';

/** Language-neutral project facts. Descriptions live in src/i18n/. */
export interface Project {
  id: ProjectId;
  title: string;
  role: string;
  categories: Category[];
  metric?: number;
  stack: string[];
  links: { kind: LinkKind; href: string }[];
  /** Spans the full row, picture beside text. */
  featured?: boolean;
  /** Shown on the card and in the details. Without one, the card falls back to an illustration. */
  screenshot?: { src: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    id: 'lavish',
    title: 'Lavish Nails & Spa',
    role: 'Developer',
    categories: [],
    stack: ['React.js', 'TypeScript', 'TailwindCSS', 'Framer Motion', 'React Router', 'Vite', 'Vitest', 'Cloudinary', 'Netlify'],
    links: [{ kind: 'site', href: 'https://lavishnailsstockton.beauty/' }],
    screenshot: { src: '/images/lavish.jpg', width: 1671, height: 940 },
    featured: true,
  },
  {
    id: 'orator',
    title: 'OratorAI',
    role: 'Frontend Developer',
    categories: ['AI'],
    metric: 10,
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'TailwindCSS', 'Framer Motion', 'AWS SQS', 'Node.js', 'MySQL'],
    links: [
      { kind: 'demo', href: 'https://fptoratorai.netlify.app/' },
      { kind: 'code', href: 'https://github.com/TechCompanyOratorAI/OratorAI-FE' },
    ],
    screenshot: { src: '/images/oratorai.png', width: 1776, height: 999 },
  },
  {
    id: 'evcare',
    title: 'EVCare',
    role: 'Frontend Developer',
    categories: ['AI'],
    metric: 8,
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'TailwindCSS', 'Firebase', 'Node.js', 'MongoDB', 'Gemini AI'],
    links: [{ kind: 'code', href: 'https://github.com/devbaoo/WDP301-EVCare-FE' }],
    screenshot: { src: '/images/evcare.png', width: 1316, height: 740 },
  },
  {
    id: 'quizlingo',
    title: 'Quizlingo',
    role: 'Frontend-focused Fullstack Developer',
    categories: ['AI', 'Full-stack'],
    metric: 15,
    stack: ['React.js', 'TypeScript', 'Redux Toolkit', 'React Router', 'TailwindCSS', 'Ant Design', 'Firebase', 'OpenAI', 'Node.js', 'MongoDB'],
    links: [
      { kind: 'frontend', href: 'https://github.com/devbaoo/FE_Quizlingo' },
      { kind: 'backend', href: 'https://github.com/devbaoo/BE_Quizlingo' },
    ],
    screenshot: { src: '/images/quizlingo.png', width: 1899, height: 940 },
  },
  {
    id: 'claim',
    title: 'Claim Request',
    role: 'Frontend Developer',
    categories: ['Full-stack'],
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'RESTful APIs'],
    links: [],
  },
];

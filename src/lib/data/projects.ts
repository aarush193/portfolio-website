export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'frontend';

export interface ProjectTrace {
  endpoint: string;
  method: 'GET' | 'POST' | 'RPC';
  status: string;
  latency: string;
  guarantee: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  engineeringDecisions: { title: string; detail: string }[];
  verification: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  flagship: boolean;
  year: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo: string;
  domain: string;
  simulatorType: 'tripplanner' | 'skillswap' | 'express' | 'todo' | 'notes';
  trace: ProjectTrace;
  caseStudy: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    slug: 'express-gym',
    title: 'Express Gym Platform',
    subtitle: 'Server-Side Routing & Multi-Page Web App',
    category: 'frontend',
    flagship: false,
    year: '2025',
    domain: 'express-html-site.onrender.com',
    summary:
      'Responsive multi-page fitness platform powered by Node.js and Express.js with structured route handlers, static asset serving, contact validation, and interactive FAQ components.',
    highlights: [
      'Modular Express.js routing layer serving Home, Services, About, and Contact endpoints',
      'Server-backed form validation and structured HTTP response handling',
      'Responsive multi-breakpoint layout with interactive accordions'
    ],
    tech: ['Node.js', 'Express.js', 'HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/aarush193/express-html-site.git',
    demo: 'https://express-html-site.onrender.com',
    simulatorType: 'express',
    trace: {
      endpoint: '/api/contact',
      method: 'POST',
      status: '200 OK',
      latency: '24ms',
      guarantee: 'Validated server route'
    },
    caseStudy: {
      problem:
        'Needed a clean server-rendered multi-page business site without heavy client frameworks, demonstrating HTTP routing fundamentals and form handling in Express.',
      architecture: [
        'Express router separates public page routes from form submission handlers.',
        'Static middleware serves optimized stylesheets and client interaction scripts.'
      ],
      engineeringDecisions: [
        {
          title: 'Lean server routing',
          detail: 'Kept client JavaScript minimal—focused strictly on FAQ toggles, scroll reveals, and input feedback.'
        }
      ],
      verification: 'Deployed live on Render and verified route responses and form validation across mobile and desktop viewports.'
    }
  },
  {
    slug: 'todo-state-system',
    title: 'Todo List App',
    subtitle: 'Task Management & Local Persistence',
    category: 'frontend',
    flagship: false,
    year: '2025',
    domain: 'todo-list-xi-fawn.vercel.app',
    summary:
      'Task manager supporting complete CRUD operations, nested subtasks, real-time search filtering, priority sorting, and durable LocalStorage synchronization.',
    highlights: [
      'Full CRUD task lifecycle with nested subtask progress tracking',
      'Instant search filtering and priority status toggles',
      'Automatic LocalStorage serialization across sessions'
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    github: 'https://github.com/aarush193/todo-list',
    demo: 'https://todo-list-xi-fawn.vercel.app/',
    simulatorType: 'todo',
    trace: {
      endpoint: 'localStorage.tasks',
      method: 'GET',
      status: 'SYNCED',
      latency: '1ms',
      guarantee: 'Zero-latency client state'
    },
    caseStudy: {
      problem: 'Practice predictable DOM state management and nested subtask updates in vanilla ES6+ without framework abstractions.',
      architecture: [
        'Centralized state array synced to LocalStorage on every mutation.',
        'Pure filter pipeline handles search query and completion state simultaneously.'
      ],
      engineeringDecisions: [
        {
          title: 'Single source of truth before rendering',
          detail: 'All DOM updates derive from state transformations rather than ad-hoc DOM mutations.'
        }
      ],
      verification: 'Deployed on Vercel and verified persistence across reloads and nested subtask edge cases.'
    }
  },
  {
    slug: 'notes-app-react',
    title: 'Notes App',
    subtitle: 'Modular React Note-Taking Workspace',
    category: 'frontend',
    flagship: false,
    year: '2025',
    domain: 'notes-app-react-kappa-blue.vercel.app',
    summary:
      'Modular note-taking workspace built with React Hooks, instant keyword search, clean card composition, and persistent LocalStorage caching.',
    highlights: [
      'Composable functional components driven by custom React Hooks',
      'Instant live search across note titles and body content',
      'Responsive grid adapting smoothly from mobile to desktop'
    ],
    tech: ['React', 'JavaScript', 'CSS3', 'LocalStorage'],
    github: 'https://github.com/aarush193/notes-app-react',
    demo: 'https://notes-app-react-kappa-blue.vercel.app/',
    simulatorType: 'notes',
    trace: {
      endpoint: 'useLocalStorage("notes")',
      method: 'GET',
      status: 'HYDRATED',
      latency: '2ms',
      guarantee: 'Hook-driven sync'
    },
    caseStudy: {
      problem: 'Build a clean, distraction-free personal notes workspace using reusable React Hooks.',
      architecture: [
        'Custom persistence hooks decouple storage reads/writes from presentation components.',
        'Derived search filtering avoids duplicated filtered-state bugs.'
      ],
      engineeringDecisions: [
        {
          title: 'Derived filtering over mirrored state',
          detail: 'Computed visible notes directly from query + notes array to prevent stale search views.'
        }
      ],
      verification: 'Deployed on Vercel and verified create, edit, filter, and delete flows.'
    }
  }
];

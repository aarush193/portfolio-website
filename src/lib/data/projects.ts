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
  accent: {
    light: string;
    dark: string;
  };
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
    slug: 'tripplanner-ai',
    title: 'TripPlanner AI',
    subtitle: 'Multimodal Travel Planning & Route Engine',
    category: 'ai',
    flagship: true,
    year: '2026',
    accent: { light: '#4F46E5', dark: '#818CF8' },
    domain: 'trip-planner-orpin-omega.vercel.app',
    summary:
      'Multimodal itinerary planner engineered with Next.js 16, React 19, and TypeScript. Extracts landmarks and categories from uploaded screenshots via Google Gemini 3.7 Vision, then optimizes multi-day travel routes using geospatial clustering.',
    highlights: [
      'Gemini 3.7 Vision extraction pipeline for landmarks, categories, and trip context from screenshots',
      'Geospatial itinerary optimizer combining Haversine distance, K-Means/Medoids, Farthest-First, and 2-Opt local search',
      'OpenStreetMap / Nominatim geocoding and place discovery with offline deterministic fallback',
      'Supabase & PostgreSQL storage with Row-Level Security, PL/pgSQL triggers, and 36 passing offline unit tests'
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Gemini 3.7 Vision', 'REST APIs', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/aarush193',
    demo: 'https://trip-planner-orpin-omega.vercel.app/',
    simulatorType: 'tripplanner',
    trace: {
      endpoint: '/api/extract-landmarks',
      method: 'POST',
      status: '200 OK',
      latency: '142ms',
      guarantee: '36/36 route & extraction tests passing'
    },
    caseStudy: {
      problem:
        'Travelers collect screenshots from reels, blogs, and maps, then manually spend hours sorting pins into sensible day-by-day routes without backtracking across a city.',
      architecture: [
        'Next.js 16 App Router handles upload intake and server-side Gemini 3.7 Vision structured JSON extraction.',
        'Extracted place names resolve to coordinates via Nominatim REST geocoding with a local cached fallback layer.',
        'A pure TypeScript geospatial engine partitions stops by day using K-Means/Medoids & Farthest-First seeding, then runs 2-Opt edge swaps over Haversine distances.',
        'User itineraries persist in PostgreSQL behind Supabase Auth and strict Row-Level Security policies.'
      ],
      engineeringDecisions: [
        {
          title: 'Deterministic 2-Opt over LLM-ordered itineraries',
          detail:
            'Language models frequently hallucinate geography and suggest zig-zagging routes. Keeping Gemini strictly for visual extraction and delegating ordering to Haversine + 2-Opt made routes mathematically verifiable and testable offline.'
        },
        {
          title: '36 Offline Unit Tests for the Routing Core',
          detail:
            'Separated coordinate clustering and 2-Opt optimization from network calls so edge cases (single-stop days, distant outliers, duplicate coordinates) run deterministically in milliseconds.'
        }
      ],
      verification:
        'Verified with 36 offline unit tests covering clustering balance, Haversine accuracy, and 2-Opt convergence, plus live end-to-end screenshot parsing against Gemini 3.7 Vision.'
    }
  },
  {
    slug: 'skillswap',
    title: 'SkillSwap',
    subtitle: 'Time-Bank Skill Exchange & Atomic Ledger',
    category: 'fullstack',
    flagship: true,
    year: '2026',
    accent: { light: '#0D9488', dark: '#2DD4BF' },
    domain: 'skillswap-orcin-psi.vercel.app',
    summary:
      'Full-stack collaborative time-bank platform where members trade mentoring and technical sessions using Time Credits. Built on Next.js 16 SSR and PostgreSQL RPC functions to guarantee atomic escrow locks and zero-overdraft settlements.',
    highlights: [
      'Two-sided Time Bank economy with available vs. reserved escrow balances and proposal lifecycles',
      'Transactional PostgreSQL RPC functions enforcing atomic ledger settlements and Row-Level Security',
      'Two-party completion confirmation preventing premature credit release or double-spending',
      'Migrated to Next.js 16 SSR architecture, resolving 15+ server/client hydration mismatches'
    ],
    tech: ['Next.js 16', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'PL/pgSQL', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/aarush193/SkillSwap',
    demo: 'https://skillswap-orcin-psi.vercel.app/',
    simulatorType: 'skillswap',
    trace: {
      endpoint: 'execute_exchange(session_id)',
      method: 'RPC',
      status: 'COMMITTED',
      latency: '64ms',
      guarantee: 'ACID escrow + RLS enforced'
    },
    caseStudy: {
      problem:
        'Peer-to-peer skill exchanges break down when balances are updated optimistically from client code—race conditions, partial failures, or skipped confirmations corrupt user credit totals.',
      architecture: [
        'Next.js 16 Server Components fetch authenticated profile ledgers and active exchange proposals without client waterfalls.',
        'Proposal acceptance reserves Time Credits in an escrow state inside PostgreSQL rather than deducting directly.',
        'Final settlement runs through a single PL/pgSQL RPC function (`execute_exchange`) requiring dual confirmation and writing an immutable ledger row.'
      ],
      engineeringDecisions: [
        {
          title: 'Database-level RPC transactions instead of multi-step client API calls',
          detail:
            'Moving balance checks, escrow release, and ledger insertion into one PostgreSQL transaction eliminates race conditions and guarantees balance invariants.'
        },
        {
          title: 'Next.js 16 SSR hydration cleanup',
          detail:
            'Audited cookie-backed Supabase SSR auth boundaries and eliminated 15+ hydration mismatches across protected dashboard routes.'
        }
      ],
      verification:
        'Tested negative-balance guards, concurrent proposal acceptance, and two-party settlement flows directly against Supabase PostgreSQL.'
    }
  },
  {
    slug: 'express-gym',
    title: 'Express Gym Platform',
    subtitle: 'Server-Side Routing & Multi-Page Web App',
    category: 'frontend',
    flagship: false,
    year: '2025',
    accent: { light: '#C2410C', dark: '#FB923C' },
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
    accent: { light: '#4338CA', dark: '#818CF8' },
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
    accent: { light: '#B45309', dark: '#FBBF24' },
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

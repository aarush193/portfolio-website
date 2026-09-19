export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  university?: string;
  period: string;
  location?: string;
  type: 'degree' | 'certification';
}

export interface CapabilityDomain {
  id: string;
  name: string;
  focus: string;
  skills: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Front-End Development Intern',
    company: 'Radixcube Solutions Pvt. Ltd.',
    duration: '3 Months',
    location: 'Hybrid / Remote',
    summary:
      'Built responsive web interfaces and collaborated in agile Git workflows during a three-month engineering internship.',
    highlights: [
      'Developed user-facing UI modules with semantic HTML, modern CSS, and interactive JavaScript.',
      'Applied responsive layout standards across mobile, tablet, and desktop breakpoints.',
      'Improved debugging, cross-browser QA, and iterative feature testing habits.',
      'Practiced team Git branching, code reviews, and structured sprint delivery.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git']
  }
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science & Engineering',
    institution: 'Institute of Engineering and Technology (IET), Khandari',
    university: 'Dr. Bhimrao Ambedkar University (DBRAU)',
    period: '2021 – 2025',
    location: 'Agra, India',
    type: 'degree'
  },
  {
    degree: 'The Ultimate Web Development Course',
    field: 'Full-Stack Web Engineering Certification',
    institution: 'Udemy (CodeWithHarry)',
    period: 'Completed 2026',
    type: 'certification'
  }
];

export const capabilityDomains: CapabilityDomain[] = [
  {
    id: 'frontend',
    name: 'Frontend & SSR Systems',
    focus: 'Fast server-rendered UIs, accessible component design, and responsive layouts.',
    skills: ['Next.js 16', 'React 19', 'SvelteKit / Svelte 5', 'TypeScript', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5 / CSS3']
  },
  {
    id: 'backend',
    name: 'Backend Services & APIs',
    focus: 'Structured REST endpoints, middleware, server actions, and transactional workflows.',
    skills: ['Node.js', 'Express.js', 'PostgreSQL RPC Functions', 'RESTful APIs', 'Auth Middleware', 'Input Validation']
  },
  {
    id: 'data',
    name: 'Database & Security',
    focus: 'Normalized schemas, Row-Level Security policies, PL/pgSQL triggers, and ACID ledgers.',
    skills: ['PostgreSQL', 'Supabase (Auth & RLS)', 'PL/pgSQL Triggers', 'MongoDB', 'Query Optimization', 'ACID Ledgers']
  },
  {
    id: 'ai',
    name: 'AI & Algorithmic Pipelines',
    focus: 'Multimodal vision extraction paired with deterministic geospatial algorithms.',
    skills: ['Gemini 3.7 Vision', '2-Opt Local Search', 'K-Means / Medoids', 'Haversine Clustering', 'Nominatim REST', 'Structured JSON']
  },
  {
    id: 'tooling',
    name: 'Tooling & Cloud Delivery',
    focus: 'Version control hygiene, API testing, and modern cloud deployment pipelines.',
    skills: ['Git & GitHub', 'Vercel', 'Render', 'Postman', 'VS Code / Cursor', 'Linux Basics']
  }
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  status: 'Present' | 'Prior';
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Maps a stack pill label to the primary highlight index it contributed to */
  skillMap: Record<string, number>;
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

export interface AchievementItem {
  title: string;
  role: string;
  period: string;
  metric: string;
  detail: string;
}

export interface CapabilityDomain {
  id: string;
  name: string;
  focus: string;
  skills: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'cloudplayxp',
    role: 'Full Stack Web Developer Intern',
    company: 'CloudplayXP',
    status: 'Present',
    duration: '10/2026 – Present',
    location: 'Faridabad, Haryana',
    summary:
      'Building AI-powered event web platforms, interactive 3D browser experiences, and Python desktop automation tools across full-stack production deployments.',
    highlights: [
      'Revamped an existing AI-powered photobooth platform with Next.js, React, TypeScript, and MongoDB, redesigning workflows, building a live event owner monitoring dashboard, and implementing a multi-layout AI generation API.',
      'Built and deployed an interactive corporate training game using Next.js, React, HTML, CSS, and JavaScript featuring drag-and-drop simulation gameplay, Blender 3D assets, and AI-generated voice prompts.',
      'Created a Python desktop application with Tkinter to automate magnet flashing and music uploads with automatic audio-to-MP3 conversion, link-based audio handling, and manual trimming.',
      'Developed the front-end design for a robo-arm app which is being used in multiple events.',
      'Managed live AI photobooth operations at a ~800-attendee corporate event, coordinating team workflows, registration-ID photo tracking, and real-time backend mismatch debugging.'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'Python', 'Tkinter', 'Blender 3D'],
    skillMap: {
      'Next.js': 0,
      React: 0,
      TypeScript: 0,
      MongoDB: 0,
      Python: 2,
      Tkinter: 2,
      'Blender 3D': 1
    }
  },
  {
    id: 'radixcube',
    role: 'Front-End Development Intern',
    company: 'Radixcube Solutions Pvt. Ltd.',
    status: 'Prior',
    duration: '09/2024 – 11/2024',
    location: 'Hybrid / Remote',
    summary:
      'Built responsive web interfaces and collaborated in agile Git workflows during a three-month front-end engineering internship.',
    highlights: [
      'Developed user-facing UI modules with semantic HTML, modern CSS, and interactive JavaScript.',
      'Applied responsive layout standards across mobile, tablet, and desktop breakpoints.',
      'Improved debugging, cross-browser QA, and iterative feature testing habits.',
      'Practiced team Git branching, code reviews, and structured sprint delivery.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Git'],
    skillMap: {
      HTML5: 0,
      CSS3: 0,
      JavaScript: 0,
      'Responsive UI': 1,
      Git: 3
    }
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

export const achievements: AchievementItem[] = [
  {
    title: 'Smart India Hackathon 2023',
    role: 'Team Contributor',
    period: '2023',
    metric: '6-member team',
    detail:
      'Collaborated across solution architecture, technical implementation, and live project presentation under national hackathon constraints.'
  },
  {
    title: 'Coder Cops',
    role: 'President',
    period: 'College Chapter',
    metric: '8+ events · 60+ students',
    detail:
      'Organized 8+ campus coding events reaching 60+ students, coordinated event execution, and mentored peers in web development fundamentals.'
  }
];

export const capabilityDomains: CapabilityDomain[] = [
  {
    id: 'frontend',
    name: 'Frontend & Interactive UI',
    focus: 'Fast SSR interfaces, interactive simulations, accessible design systems, and fluid motion.',
    skills: [
      'Next.js 16',
      'React 19',
      'SvelteKit / Svelte 5',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'JavaScript (ES6+)',
      'HTML5 / CSS3'
    ]
  },
  {
    id: 'backend',
    name: 'Backend, Databases & Auth',
    focus: 'REST endpoints, normalized schemas, Row-Level Security, and transactional database workflows.',
    skills: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Supabase (Auth & RLS)',
      'MongoDB',
      'PL/pgSQL',
      'SQL',
      'REST APIs'
    ]
  },
  {
    id: 'ai',
    name: 'AI, Spatial & Desktop Automation',
    focus: 'Multimodal vision pipelines paired with deterministic geospatial routing and Python desktop tools.',
    skills: [
      'Gemini Vision',
      '2-Opt Local Search',
      'K-Means / Medoids',
      'Haversine Clustering',
      'Python',
      'Tkinter',
      'Blender 3D'
    ]
  },
  {
    id: 'tooling',
    name: 'Developer Tools & AI Workflow',
    focus: 'Version control hygiene, cloud deployments, API testing, and AI-accelerated engineering workflows.',
    skills: [
      'Git & GitHub',
      'Vercel',
      'Render',
      'Postman',
      'VS Code',
      'Claude Code',
      'OpenAI Codex',
      'Antigravity'
    ]
  }
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  periodOrStatus?: string;
  location?: string;
  current?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'web' | 'academic';
  categoryLabel: string;
  description: string;
  highlights: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrlPlaceholder: string;
  liveDemoUrlPlaceholder: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  detail: string;
  note?: string;
}

export const PERSONAL_INFO = {
  fullName: 'Basavanth Reddy',
  location: 'Bengaluru, Karnataka, India',
  shortLocation: 'Bengaluru, India',
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Artificial Intelligence and Machine Learning',
  university: 'REVA University',
  academicLevel: '3rd Semester',
  githubUrl: 'https://github.com/basavanth677',
  linkedinUrl: 'https://www.linkedin.com/in/basavanth-reddy-a82a8a392/',
  // Editable placeholders — replace with your actual contact details before deploying
  email: 'your.email@example.com',
  emailIsPlaceholder: true,
  phone: '+91 XXXXX XXXXX',
  phoneIsPlaceholder: true,
  // Optional: Add a Formspree or Web3Forms endpoint (e.g. "https://formspree.io/f/your-id") to enable live form delivery
  formEndpoint: '',
  // Optional: Add a direct link to your hosted PDF resume (e.g. "/resume.pdf")
  resumePdfUrl: '',
};

export const HERO_CONTENT = {
  intro: "HELLO, I'M",
  name: 'Basavanth Reddy',
  headline: 'AI & ML Student | Aspiring Software Developer | Tech Enthusiast',
  description:
    "I'm a B.Tech student specializing in Artificial Intelligence and Machine Learning, interested in building practical solutions through programming, web technologies, and emerging AI concepts. I enjoy learning new technologies and turning ideas into useful applications.",
  heroImage: '/src/assets/images/hero_ai_architecture_1796960926099.jpg',
  heroImageAlt:
    'Abstract geometric neural lattice and metallic prism architecture representing artificial intelligence and software engineering',
};

export const ABOUT_CONTENT = {
  heading: 'About Me',
  paragraphs: [
    "I'm currently pursuing my B.Tech in Artificial Intelligence and Machine Learning at REVA University. I enjoy exploring technology, developing web applications, solving programming problems, and learning how software systems work.",
    'My academic journey has helped me build a foundation in programming, data structures, databases, and web application development.',
    'I believe in continuous learning, practical implementation, and improving my technical abilities through real-world projects.',
  ],
  infoCards: [
    {
      label: 'Education',
      value: 'B.Tech in AIML',
    },
    {
      label: 'Location',
      value: 'Bengaluru, India',
    },
    {
      label: 'Current Status',
      value: 'Student / Open to Learning Opportunities',
    },
  ],
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'reva-btech',
    degree: 'B.Tech – Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    location: 'Bengaluru, Karnataka',
    periodOrStatus: 'Currently pursuing – 3rd Semester',
    current: true,
  },
  {
    id: 'puc',
    degree: 'Pre-University Course (PUC)',
    institution: 'Jnanaamrutha PU College, Ballari',
  },
  {
    id: 'sslc',
    degree: 'SSLC',
    institution: 'RACE Concept School, Raichur',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational syntax, logic & problem solving',
    skills: ['C', 'Java', 'Python'],
  },
  {
    id: 'web-backend',
    title: 'Web & Backend',
    subtitle: 'Interactive interfaces & cloud backend services',
    skills: ['Web Application Development', 'Supabase'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Algorithms, intelligence & computational thinking',
    skills: ['Data Structures', 'Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational modeling & structured querying',
    skills: ['MySQL', 'SQL Fundamentals'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tech-park-booking',
    title: 'Tech Park – Online Ticket Booking Application',
    category: 'web',
    categoryLabel: 'Web Application',
    description:
      'Developed an online booking application concept to support ticket browsing and booking through a web interface. Worked with web technologies and Supabase as part of the application development.',
    highlights: [
      'Designed an intuitive web interface for browsing available tickets and initiating bookings.',
      'Integrated Supabase as part of the backend data and application workflow.',
      'Structured the booking flow for clear, responsive user interaction across devices.',
    ],
    technologies: ['Web Technologies', 'Supabase'],
    imageUrl: '/src/assets/images/project_tech_park_booking_1796960926493.jpg',
    imageAlt: 'Isometric illustration of a modern tech park and digital ticket booking interface',
    githubUrlPlaceholder: 'Repository URL placeholder (update in src/data/portfolio.ts)',
    liveDemoUrlPlaceholder: 'Live demo URL placeholder (update in src/data/portfolio.ts)',
  },
  {
    id: 'solar-pv-system',
    title: 'Solar PV System',
    category: 'academic',
    categoryLabel: 'Academic Project',
    description:
      'An academic project focused on a solar photovoltaic system and its role in converting solar energy into electrical energy.',
    highlights: [
      'Examined the core principles behind photovoltaic energy conversion from sunlight to electricity.',
      'Analyzed system components, energy flow, and practical renewable energy applications.',
      'Documented technical findings as part of academic engineering coursework.',
    ],
    technologies: [],
    imageUrl: '/src/assets/images/project_solar_pv_1796960926435.jpg',
    imageAlt: 'Solar photovoltaic panel array capturing sunlight for electrical energy conversion',
    githubUrlPlaceholder: 'Project documentation URL placeholder (update in src/data/portfolio.ts)',
    liveDemoUrlPlaceholder: 'Presentation / report URL placeholder (update in src/data/portfolio.ts)',
  },
  {
    id: 'web-based-games',
    title: 'Web-Based Games',
    category: 'web',
    categoryLabel: 'Interactive Web',
    description:
      'Created browser-based games to practise web development concepts and interactive application design.',
    highlights: [
      'Built interactive browser gameplay loops to strengthen client-side logic and state handling.',
      'Practised responsive layout and immediate visual feedback in web applications.',
      'Focused on clean usability and smooth player interaction directly in the browser.',
    ],
    technologies: ['Web Development'],
    imageUrl: '/src/assets/images/project_web_games_1796960928219.jpg',
    imageAlt: 'Isometric geometric puzzle tiles and interactive game mechanics illustration',
    githubUrlPlaceholder: 'Repository URL placeholder (update in src/data/portfolio.ts)',
    liveDemoUrlPlaceholder: 'Playable demo URL placeholder (update in src/data/portfolio.ts)',
  },
];

export const CERTIFICATIONS_AND_ACHIEVEMENTS: CertificationItem[] = [
  {
    id: 'ibm-cert',
    title: 'IBM Certificate',
    detail: 'Exact certification title to be added.',
    note: 'Placeholder ready to be updated with official IBM credential title and verification link.',
  },
  {
    id: 'academic-web-exp',
    title: 'Academic Project Experience',
    detail: 'Academic project experience in web applications.',
    note: 'Hands-on implementation of user-facing interfaces and backend workflows such as Supabase.',
  },
  {
    id: 'problem-solving',
    title: 'Problem-Solving Experience',
    detail: 'Programming and technology-based problem-solving experience.',
    note: 'Continuous practice across C, Java, Python, data structures, and relational databases.',
  },
];

export const CONTACT_CONTENT = {
  heading: "Let's Build Something Together",
  description:
    "I'm always interested in learning, collaborating, and exploring opportunities to work on innovative technology projects.",
};

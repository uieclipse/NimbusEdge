// src/data/profile.js
// Single source of truth for portfolio content (kept in sync with the CV).

export const PROFILE = {
  name: 'Sanjay Nandi',
  firstName: 'Sanjay',
  headline: 'Senior Lead UI/UX · Frontend Technical Lead',
  roles: [
    'Senior Lead UI/UX',
    'Frontend Technical Lead',
    'React.js & Next.js Engineer',
    'Flutter App Developer',
    'Design-System Builder',
  ],
  location: 'Kolkata, West Bengal, India',
  email: 'sanjaynandi13@gmail.com',
  phone: '+91 6289091623',
  linkedin: 'https://www.linkedin.com/in/sanjay-nandi-28abb9160/',
  github: 'https://github.com/uieclipse',
  portfolio: 'https://uieclipse.github.io/NimbusEdge',
  // Drop a photo at public/profile.jpg to replace the monogram in the hero.
  photo: 'profile.jpg',
  // CV PDF served from public/files (path is relative to the site base URL).
  resume: 'files/Sanjay-Nandi-Resume.pdf',
  resumeFileName: 'Sanjay-Nandi-Resume.pdf',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST (UTC+5:30)',
  available: true,
  quote: 'I turn complex wealth-tech workflows into fast, simple interfaces people trust.',
  summary: [
    'Frontend lead with 8+ years of experience building web and mobile products, including 7+ years in wealth-tech at Finlabs India.',
    'I rose from Frontend Developer to Technical Lead to Senior Lead UI/UX, leading frontend engineering for platforms used by investment advisors, distributors and investors.',
    'I build with React.js, Next.js, TypeScript, Redux and Flutter, delivered a shared component library that doubled feature delivery speed, and drove an 80% web performance gain. I mentor a team of 10 developers and own code reviews, Git standards and API contracts.',
  ],
};

export const FACTS = [
  { label: 'Role', value: 'Senior Lead UI/UX' },
  { label: 'Experience', value: '8+ years' },
  { label: 'Focus', value: 'React.js, Next.js, TypeScript & Flutter' },
  { label: 'Domain', value: 'Wealth-tech & Fintech' },
  { label: 'Based in', value: 'Kolkata, India' },
  { label: 'Languages', value: 'English, Bengali, Hindi' },
];

export const STATS = [
  { value: 8, suffix: '+', label: 'Years building products' },
  { value: 7, suffix: '+', label: 'Years in wealth-tech' },
  { value: 80, suffix: '%', label: 'Web performance gain' },
  { value: 2, suffix: 'x', label: 'Faster feature delivery' },
  { value: 10, suffix: '', label: 'Developers mentored' },
];

export const SKILL_GROUPS = [
  {
    label: 'Frontend',
    items: [
      { name: 'React.js', icon: 'react', level: 94 },
      { name: 'Next.js', icon: 'nextjs', level: 84 },
      { name: 'TypeScript', icon: 'typescript', level: 86 },
      { name: 'JavaScript (ES6+)', icon: 'javascript', level: 93 },
      { name: 'Redux Toolkit', icon: 'redux', level: 88 },
      { name: 'Angular', icon: 'angular', level: 70 },
      { name: 'HTML5', icon: 'html5', level: 96 },
      { name: 'CSS3', icon: 'css3', level: 94 },
      { name: 'Sass / SCSS', icon: 'sass', level: 92 },
      { name: 'Tailwind CSS', icon: 'tailwindcss', level: 85 },
      { name: 'jQuery', icon: 'jquery', level: 80 },
    ],
  },
  {
    label: 'Mobile',
    items: [
      { name: 'Flutter', icon: 'flutter', level: 84 },
      { name: 'Dart', icon: 'dart', level: 82 },
      { name: 'Bloc / Riverpod / Provider', icon: 'flutter', level: 78 },
      { name: 'Firebase', icon: 'firebase', level: 74 },
    ],
  },
  {
    label: 'UI & Design Systems',
    items: [
      { name: 'Shared component libraries', icon: 'react', level: 92 },
      { name: 'Figma / XD / PSD to code', icon: 'figma', level: 92 },
      { name: 'Bootstrap / React Bootstrap', icon: 'bootstrap', level: 90 },
      { name: 'Material Design', icon: 'material', level: 82 },
      { name: 'Responsive & mobile-first', icon: 'css3', level: 95 },
    ],
  },
  {
    label: 'Performance & APIs',
    items: [
      { name: 'Code-splitting & lazy loading', icon: 'vite', level: 90 },
      { name: 'REST APIs', icon: 'api', level: 92 },
      { name: 'JWT auth & role-based access', icon: 'api', level: 86 },
      { name: 'Postman', icon: 'postman', level: 85 },
    ],
  },
  {
    label: 'Testing, Build & Tools',
    items: [
      { name: 'Git / GitHub', icon: 'git', level: 92 },
      { name: 'Vite', icon: 'vite', level: 88 },
      { name: 'Webpack', icon: 'webpack', level: 74 },
      { name: 'Jest', icon: 'jest', level: 74 },
      { name: 'ESLint', icon: 'eslint', level: 85 },
      { name: 'Jira', icon: 'jira', level: 86 },
    ],
  },
];

export const LEADERSHIP = [
  'Team Leadership', 'Mentoring', 'Code Reviews', 'Coding Standards',
  'Git Branching Strategy', 'API Contracts', 'Agile',
];

export const DOMAINS = [
  'Wealth-Tech', 'Fintech', 'Investment Advisory', 'Insurance',
  'Learning Management Systems', 'Performance Marketing SaaS',
];

export const EXPERIENCE = [
  {
    id: 'senior-lead',
    role: 'Senior Lead UI/UX',
    company: 'Finlabs India Pvt Ltd',
    location: 'Remote',
    period: 'Jan 2026 — Oct 2026',
    start: '2026-01',
    end: '2026-10',
    intro: 'Led frontend engineering for wealth-tech products used by advisors, distributors and investors, on web (React) and mobile (Flutter).',
    points: [
      'Led frontend for the Investment Advisory Platform (IAP): portfolio dashboards, fund discovery, model portfolios and risk profiling.',
      'Built investor dashboards for portfolio value, returns, asset allocation and transactions, with accurate real-time data.',
      'Built onboarding, KYC and risk-profiling flows that reduced user drop-offs.',
      'Built the learning management system (LMS) in React with courses, assessments, progress tracking and role-based screens.',
      'Built cross-platform Flutter apps for Android and iOS from a single codebase.',
      'Created a shared React component library (TypeScript + Sass) that made feature delivery 2x faster.',
      'Improved web performance by 80% through code-splitting, lazy loading and API optimisation.',
      'Integrated REST APIs with backend teams and used Postman for API testing.',
      'Mentored 10 developers and owned code reviews, coding standards, the Git branching strategy and API contracts.',
    ],
    tech: ['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Redux', 'Flutter', 'Dart', 'REST APIs', 'Git', 'Jira', 'Postman'],
  },
  {
    id: 'tech-lead',
    role: 'Technical Lead (Frontend)',
    company: 'Finlabs India Pvt Ltd',
    location: 'Kolkata, India',
    period: 'Jan 2024 — Jan 2026',
    start: '2024-01',
    end: '2026-01',
    intro: 'Set technical direction for the frontend team across the company\'s wealth-tech products.',
    points: [
      'Led frontend development for the company\'s wealth-tech products, setting technical direction and reviewing code for the frontend team.',
      'Built and maintained responsive interfaces with React.js, TypeScript, HTML5 and Git-based workflows.',
    ],
    tech: ['React.js', 'TypeScript', 'HTML5', 'Git'],
  },
  {
    id: 'frontend-dev',
    role: 'Frontend Developer',
    company: 'Finlabs India Pvt Ltd',
    location: 'Kolkata, India',
    period: 'Jun 2019 — Jan 2024',
    start: '2019-06',
    end: '2024-01',
    intro: 'Built client-facing portals across wealth-tech, insurance and learning.',
    points: [
      'Built front-end interfaces for Finexa, an integrated tech platform for investment advisors, wealth managers and distributors.',
      'Developed the customer portal for Aegon Life Insurance.',
      'Built ExamPro, an online exam and quiz portal for Capgemini, and a quiz portal for Mahindra Finance.',
      'Developed a learning management system (LMS) for Kotak Education Foundation.',
      'Created reusable components in React.js and Angular with TypeScript, SCSS, Bootstrap and Material Design.',
      'Converted PSD, Adobe XD and Illustrator designs into pixel-perfect, responsive, cross-browser pages.',
    ],
    tech: ['React.js', 'Angular', 'TypeScript', 'SCSS', 'Bootstrap', 'Material Design'],
  },
  {
    id: 'adwalnut',
    role: 'Web Developer',
    company: 'Adwalnut',
    location: 'Kolkata, India',
    period: 'Jun 2018 — Jun 2019',
    start: '2018-06',
    end: '2019-06',
    intro: 'Front-end work on a SaaS performance-marketing platform.',
    points: [
      'Developed front-end features for AdWalnut, a SaaS performance-marketing platform that lets ad networks, publishers, agencies and media buyers measure and optimise advertising traffic.',
      'Built dashboards for click monitoring and conversion reporting.',
      'Customised the white-label interface so clients could rebrand the platform with their own name and styling.',
      'Wrote responsive layouts with HTML, CSS, JavaScript and jQuery.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
  },
];

export const PROJECT_FILTERS = ['All', 'Wealth-tech', 'Insurance', 'Learning', 'SaaS', 'Personal'];

export const PROJECTS = [
  {
    name: 'Portfolio Website',
    category: 'Personal',
    status: 'live',
    featured: true,
    description: 'My personal portfolio: an interactive one-page site with a command-line terminal, animated stats, filterable skills and projects, and an expandable experience timeline.',
    metrics: [
      { label: 'Year', value: '2026' },
      { label: 'Stack', value: 'React 19' },
    ],
    achievements: [
      'Interactive terminal: visitors type commands like "skills" or "contact" to explore the CV.',
      'Pill navbar with scroll-spy, typewriter hero, skills marquee, count-up stats and a scroll progress bar.',
      'Filterable skills and projects, an expandable experience timeline, copy-to-clipboard contact and a mailto project form.',
      'All content driven from one data file; responsive and reduced-motion friendly.',
    ],
    stack: ['react', 'vite', 'javascript', 'css3', 'github'],
    github: 'https://github.com/uieclipse/NimbusEdge',
    demo: 'https://uieclipse.github.io/NimbusEdge',
  },
  {
    name: 'Investment Advisory Platform',
    category: 'Wealth-tech',
    status: 'live',
    featured: true,
    description: 'Wealth-tech platform for advisors and investors on web (React) and mobile (Flutter): portfolio dashboards, fund discovery, model portfolios and risk profiling.',
    metrics: [
      { label: 'Perf gain', value: '80%' },
      { label: 'Platforms', value: 'Web + App' },
    ],
    achievements: [
      'Investor dashboards for portfolio value, returns, asset allocation and transactions.',
      'Onboarding, KYC and risk-profiling flows that reduced drop-offs.',
      'Code-splitting, lazy loading and API optimisation for an 80% performance gain.',
    ],
    stack: ['react', 'nextjs', 'typescript', 'redux', 'flutter'],
  },
  {
    name: 'Shared Component Library',
    category: 'Wealth-tech',
    status: 'live',
    featured: true,
    description: 'A reusable React component library in TypeScript and Sass, shared across products as one consistent set of UI building blocks.',
    metrics: [
      { label: 'Delivery', value: '2x faster' },
      { label: 'Built with', value: 'TS + Sass' },
    ],
    achievements: [
      'Doubled feature delivery speed across product teams.',
      'One consistent design language across IAP and LMS.',
    ],
    stack: ['react', 'typescript', 'sass'],
  },
  {
    name: 'Finexa',
    category: 'Wealth-tech',
    status: 'live',
    description: 'Front-end interfaces for an integrated tech platform for investment advisors, wealth managers and distributors.',
    metrics: [
      { label: 'Users', value: 'Advisors' },
      { label: 'Role', value: 'Frontend' },
    ],
    achievements: [
      'Reusable React components with TypeScript and SCSS.',
      'Pixel-perfect, responsive pages from design files.',
    ],
    stack: ['react', 'typescript', 'sass', 'bootstrap'],
  },
  {
    name: 'Learning Management System',
    category: 'Learning',
    status: 'live',
    description: 'An LMS built in React with courses, assessments, progress tracking and role-based screens.',
    metrics: [
      { label: 'Platform', value: 'Web' },
      { label: 'Role', value: 'Lead' },
    ],
    achievements: [
      'Course, assessment and progress-tracking flows.',
      'Role-based screens for learners, trainers and admins.',
    ],
    stack: ['react', 'javascript', 'redux'],
  },
  {
    name: 'Kotak Education Foundation LMS',
    category: 'Learning',
    status: 'live',
    description: 'A learning management system developed for Kotak Education Foundation.',
    metrics: [
      { label: 'Client', value: 'Kotak EF' },
      { label: 'Type', value: 'LMS' },
    ],
    achievements: ['Responsive, cross-browser learning experience.'],
    stack: ['react', 'typescript', 'sass'],
  },
  {
    name: 'ExamPro & Quiz Portals',
    category: 'Learning',
    status: 'live',
    description: 'ExamPro, an online exam and quiz portal for Capgemini, plus a quiz portal for Mahindra Finance.',
    metrics: [
      { label: 'Clients', value: '2' },
      { label: 'Type', value: 'Assessments' },
    ],
    achievements: ['Timed exams, quizzes and result screens.'],
    stack: ['angular', 'typescript', 'material'],
  },
  {
    name: 'Aegon Life Customer Portal',
    category: 'Insurance',
    status: 'live',
    description: 'Customer-facing portal for Aegon Life Insurance policyholders.',
    metrics: [
      { label: 'Domain', value: 'Insurance' },
      { label: 'Role', value: 'Frontend' },
    ],
    achievements: ['Responsive self-service screens for policyholders.'],
    stack: ['angular', 'typescript', 'bootstrap'],
  },
  {
    name: 'AdWalnut',
    category: 'SaaS',
    status: 'live',
    description: 'SaaS performance-marketing platform to measure and optimise advertising traffic for ad networks, publishers and agencies.',
    metrics: [
      { label: 'Type', value: 'SaaS' },
      { label: 'Feature', value: 'White-label' },
    ],
    achievements: [
      'Click-monitoring and conversion-reporting dashboards.',
      'White-label theming so clients could rebrand the platform.',
    ],
    stack: ['html5', 'css3', 'javascript', 'jquery'],
  },
  {
    name: 'NimbusEdge Hosting App',
    category: 'Personal',
    status: 'live',
    description: 'This site: a personal portfolio combined with a full managed-hosting web app in React 19 and Vite.',
    metrics: [
      { label: 'Year', value: '2026' },
      { label: 'Stack', value: 'React 19' },
    ],
    achievements: [
      'Token-based login and registration, protected routes and a user dashboard.',
      'Admin panel for hosting plans, orders and users over a REST API.',
      'Scroll animations, React Router navigation, deployed on GitHub Pages.',
    ],
    stack: ['react', 'vite', 'bootstrap', 'github'],
    github: 'https://github.com/uieclipse/NimbusEdge',
    demo: 'https://uieclipse.github.io/NimbusEdge',
  },
];

export const EDUCATION = [
  { title: 'Bachelor of Commerce (B.Com)', org: 'Netaji Subhas Open University', place: 'Kolkata', period: '2018 — 2021' },
  { title: 'Diploma in Web Design and Development', org: 'Arena Animation', place: 'Kolkata', period: '2016 — 2018' },
];

export const CERTIFICATIONS = [
  { name: 'Generative AI Foundations', issuer: 'upGrad', year: '2025' },
  { name: 'JavaScript – The Complete Guide (Beginner + Advanced)', issuer: 'Udemy', year: '2022' },
  { name: 'Understanding TypeScript', issuer: 'Udemy', year: '2021' },
  { name: 'The Complete Sass & SCSS Course: From Beginner to Advanced', issuer: 'Udemy', year: '2021' },
];

// Navbar: three links either side of the centred logo.
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES = [
  {
    title: 'Frontend Engineering',
    hand: 'A product spec or API',
    get: 'A fast, tested React / Next.js app',
    text: 'Fast, secure web apps in React.js, Next.js, TypeScript and Redux — from portfolio dashboards to KYC onboarding.',
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Mobile Apps',
    hand: 'One feature list',
    get: 'Android + iOS apps from one codebase',
    text: 'Cross-platform Android and iOS apps in Flutter and Dart from a single codebase, with Bloc, Riverpod and Firebase.',
    tags: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    title: 'UI & Design Systems',
    hand: 'Figma, XD or PSD files',
    get: 'Pixel-perfect, reusable components',
    text: 'Shared component libraries and pixel-perfect, responsive UI from Figma, Adobe XD or PSD designs.',
    tags: ['Figma to code', 'Sass', 'Bootstrap'],
  },
  {
    title: 'Performance & APIs',
    hand: 'A slow, heavy web app',
    get: 'Up to 80% faster load times',
    text: 'Code-splitting, lazy loading and API optimisation; REST integration with JWT auth and role-based access.',
    tags: ['80% faster', 'REST', 'JWT'],
  },
  {
    title: 'Team Leadership',
    hand: 'A growing frontend team',
    get: 'Reviews, standards and shared contracts',
    text: 'Mentoring developers and owning code reviews, coding standards, Git branching strategy and API contracts.',
    tags: ['Mentoring', 'Code review', 'Agile'],
  },
];

export const WHY_HIRE = [
  'Seven years shipping wealth-tech products for advisors, distributors and investors.',
  'A shared component library that made feature delivery 2x faster.',
  'An 80% web performance gain through code-splitting, lazy loading and API work.',
  'One lead for both web (React) and mobile (Flutter), plus a team of 10 mentored developers.',
];

export const MARQUEE = [
  'React.js', 'Next.js', 'TypeScript', 'Redux', 'Flutter', 'Dart', 'Sass',
  'Tailwind CSS', 'REST APIs', 'Figma', 'Jest', 'Vite',
];

export const CLIENTS = [
  'Finlabs India', 'Finexa', 'Aegon Life', 'Capgemini',
  'Mahindra Finance', 'Kotak Education Foundation', 'AdWalnut',
];

export const QUICK_BITS = [
  'B.Com, Netaji Subhas Open University',
  'Diploma in Web Design & Development',
  'Based in Kolkata, India (IST)',
  'Web + mobile in one lead',
  'Figma to code, no handoff gaps',
  'Speaks English, Bengali & Hindi',
];

// Answers are drawn from the CV; edit freely.
export const FAQ = [
  {
    q: 'What kind of roles are you looking for?',
    a: 'Frontend leadership roles — Senior Lead, Tech Lead or Staff-level frontend — plus selected freelance projects. Remote or Kolkata-based both work.',
  },
  {
    q: 'What do you build with?',
    a: 'React.js, Next.js, TypeScript and Redux Toolkit on the web; Flutter and Dart (Bloc, Riverpod, Provider, Firebase) on mobile; Sass, Tailwind and Bootstrap for styling; Jest, Vite and Webpack for testing and builds.',
  },
  {
    q: 'Can you handle both web and mobile?',
    a: 'Yes. At Finlabs I led the React web platform and built cross-platform Flutter apps for Android and iOS from a single codebase.',
  },
  {
    q: 'Do you work from designs, or without a designer?',
    a: 'Both. I turn Figma, Adobe XD and PSD files into pixel-perfect, responsive code, and I build shared component libraries so new screens stay consistent without a full design pass.',
  },
  {
    q: 'How do you lead a team?',
    a: 'I mentor developers, run code reviews, set coding standards and the Git branching strategy, and own API contracts with backend teams — I currently mentor a team of 10.',
  },
  {
    q: 'Where are you based, and how do I reach you?',
    a: 'Kolkata, India — IST (UTC+5:30). Email is fastest: sanjaynandi13@gmail.com. You can also download my resume or connect on LinkedIn.',
  },
];

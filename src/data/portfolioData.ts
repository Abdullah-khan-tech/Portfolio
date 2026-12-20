export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'x' | 'email';
  label: string;
  handle: string;
  /** Populate with your real URL (e.g. "https://github.com/your-username") or mailto address. Leave empty until ready. */
  url: string;
}

export interface ProfileStatPlaceholder {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Other Technologies';
  focus: string;
  depthLevel: number; // Visual rhythm indicator (1-4 tiers), not a fabricated percentage
}

export interface ProjectItem {
  id: string;
  category: 'Fee & POS' | 'MERN Stack' | 'AI & ML' | 'Personal Web';
  title: string;
  year: string;
  summary: string;
  architectureNote: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  /** Replace null with your verified live deployment URL when published. */
  liveUrl: string | null;
  /** Replace null with your verified GitHub repository URL when published. */
  githubUrl: string | null;
}

export interface TimelineItem {
  id: string;
  period: string;
  type: 'Education' | 'Learning Journey' | 'Practical Projects' | 'Certifications';
  title: string;
  institution: string;
  description: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: 'layout' | 'layers' | 'smartphone' | 'code' | 'server';
}

export const portfolioData = {
  personal: {
    name: 'Abdullah Khan',
    initials: 'AK',
    role: 'Full-Stack Web Developer',
    subtitle: 'Full-Stack Web Developer | React.js | Node.js | MongoDB',
    degree: 'BS Computer Science',
    university: 'Bacha Khan University',
    location: 'Pakistan',
    heroHeadline: 'Building Digital Experiences That Matter.',
    heroIntro:
      'Computer Science undergraduate at Bacha Khan University dedicated to engineering reliable full-stack web applications with React.js, Node.js, Express.js, and MongoDB—driven by curiosity in Artificial Intelligence and modern web architecture.',
    primaryGoal:
      'Build professional web applications and create exceptional digital experiences.',
    /** Replace this dummy portrait path with your own photo path (e.g. "/your-photo.jpg") when ready. */
    profileImage: '/src/assets/images/myfortpolio.png',
  },

  /**
   * Editable social & contact links.
   * Add your real profile URLs and email address here when ready.
   */
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'Configure GitHub URL',
      url: '',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Configure LinkedIn URL',
      url: '',
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: 'Configure X URL',
      url: '',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'Configure Email Address',
      url: '',
    },
  ] as SocialLinkItem[],

  about: {
    lead: 'Bridging Computer Science fundamentals with modern full-stack web engineering.',
    paragraphs: [
      'I am Abdullah Khan, a Full-Stack Web Developer and BS Computer Science student at Bacha Khan University in Pakistan. My academic foundation in algorithms, data structures, and database theory directly informs how I architect web software.',
      'My journey into web development began with crafting semantic HTML and CSS layouts, evolved through deep JavaScript problem-solving, and matured into building end-to-end applications using React.js, Node.js, Express.js, and MongoDB.',
      'Beyond full-stack engineering, I actively explore Artificial Intelligence and Machine Learning—studying how intelligent systems and data-driven models can integrate naturally into fast, accessible web interfaces.',
    ],
    /**
     * Editable milestone placeholders — replace values with your verified metrics as they grow.
     */
    stats: [
      {
        id: 'degree',
        value: 'BS CS',
        label: 'Academic Track',
        note: 'Bacha Khan University · Pakistan',
      },
      {
        id: 'stack',
        value: 'MERN',
        label: 'Core Architecture',
        note: 'MongoDB · Express · React · Node',
      },
      {
        id: 'projects',
        value: '00+',
        label: 'Shipped Projects',
        note: 'Editable metric · Update with verified count',
      },
      {
        id: 'focus',
        value: 'AI / ML',
        label: 'Research Interest',
        note: 'Python & Machine Learning Fundamentals',
      },
    ] as ProfileStatPlaceholder[],
  },

  skills: [
    {
      name: 'HTML5',
      category: 'Frontend',
      focus: 'Semantic document structure, accessibility landmarks, and SEO markup',
      depthLevel: 4,
    },
    {
      name: 'CSS3',
      category: 'Frontend',
      focus: 'Grid, Flexbox, fluid typography, custom properties, and motion',
      depthLevel: 4,
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      focus: 'ES6+, asynchronous workflows, DOM engineering, and modular patterns',
      depthLevel: 4,
    },
    {
      name: 'React.js',
      category: 'Frontend',
      focus: 'Component architecture, hooks, state management, and responsive UIs',
      depthLevel: 4,
    },
    {
      name: 'Tailwind CSS',
      category: 'Frontend',
      focus: 'Design-token systems, utility-first responsive interfaces, dark themes',
      depthLevel: 4,
    },
    {
      name: 'Node.js',
      category: 'Backend',
      focus: 'Event-driven runtime, server architecture, and middleware pipelines',
      depthLevel: 3,
    },
    {
      name: 'Express.js',
      category: 'Backend',
      focus: 'Routing, validation, authentication workflows, and structured controllers',
      depthLevel: 3,
    },
    {
      name: 'REST APIs',
      category: 'Backend',
      focus: 'Resource modeling, status semantics, JSON contracts, and error handling',
      depthLevel: 3,
    },
    {
      name: 'MongoDB',
      category: 'Database',
      focus: 'Document modeling, indexing strategies, and aggregation queries',
      depthLevel: 3,
    },
    {
      name: 'Mongoose',
      category: 'Database',
      focus: 'Schema validation, relational references, and clean data access layers',
      depthLevel: 3,
    },
    {
      name: 'Git',
      category: 'Other Technologies',
      focus: 'Branching workflows, clean commit history, and version control',
      depthLevel: 3,
    },
    {
      name: 'GitHub',
      category: 'Other Technologies',
      focus: 'Repository management, pull requests, and collaborative documentation',
      depthLevel: 3,
    },
    {
      name: 'Python',
      category: 'Other Technologies',
      focus: 'Scripting, algorithmic problem-solving, and data experimentation',
      depthLevel: 3,
    },
    {
      name: 'Machine Learning Fundamentals',
      category: 'Other Technologies',
      focus: 'Supervised learning concepts, model evaluation, and AI exploration',
      depthLevel: 2,
    },
  ] as SkillItem[],

  projects: [
    {
      id: 'college-fee-pos',
      category: 'Fee & POS',
      title: 'College Fee Management & POS System',
      year: 'Editable Showcase',
      summary:
        'Structured billing, receipt generation, and student fee ledger interface designed to streamline institutional fee collection and point-of-sale reconciliation.',
      architectureNote:
        'Built around clear ledger workflows: student installment tracking, invoice receipts, fee status filtering, and structured MongoDB record persistence.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      image: '/src/assets/images/project_fee_pos_1796534687323.jpg',
      imageAlt: 'College Fee Management and POS System dark interface showcase',
      featured: true,
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'mern-web-suite',
      category: 'MERN Stack',
      title: 'MERN Stack Web Applications',
      year: 'Editable Showcase',
      summary:
        'End-to-end full-stack web applications uniting responsive React.js interfaces with Express.js REST APIs and Mongoose-modeled MongoDB collections.',
      architectureNote:
        'Focuses on clean separation between UI state, RESTful API endpoints, schema validation, and predictable error-handling pipelines.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
      image: '/src/assets/images/project_mern_platform_1796534686835.jpg',
      imageAlt: 'MERN Stack Web Application cloud architecture showcase',
      featured: false,
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'ai-ml-explorer',
      category: 'AI & ML',
      title: 'AI & Machine Learning Projects',
      year: 'Editable Showcase',
      summary:
        'Exploratory Machine Learning and Python experiments investigating data preprocessing, classification workflows, and intelligent web integration.',
      architectureNote:
        'Combines core Computer Science mathematics and Python experimentation to understand predictive modeling and practical AI tooling.',
      technologies: ['Python', 'Machine Learning', 'JavaScript', 'React.js'],
      image: '/src/assets/images/project_ai_ml_lab_1796534687072.jpg',
      imageAlt: 'Artificial Intelligence and Machine Learning neural topology visualization',
      featured: false,
      liveUrl: null,
      githubUrl: null,
    },
    {
      id: 'personal-web-studio',
      category: 'Personal Web',
      title: 'Personal Web Development Projects',
      year: 'Editable Showcase',
      summary:
        'A curated collection of frontend interfaces, interactive layouts, and responsive web experiences built with modern CSS, JavaScript, and React.',
      architectureNote:
        'Prioritizes semantic HTML, fluid responsiveness across breakpoints, accessible keyboard navigation, and purposeful micro-interactions.',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
      image: '/src/assets/images/project_personal_web_1796534686967.jpg',
      imageAlt: 'Personal Web Development portfolio showcase on dark laptop',
      featured: false,
      liveUrl: null,
      githubUrl: null,
    },
  ] as ProjectItem[],

  timeline: [
    {
      id: 'bs-cs',
      period: 'Current Track',
      type: 'Education',
      title: 'BS Computer Science',
      institution: 'Bacha Khan University · Pakistan',
      description:
        'Pursuing an undergraduate degree in Computer Science with a focus on software engineering principles, algorithms, and modern computing systems.',
      highlights: [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Software Engineering & Web Technologies',
        'Artificial Intelligence Foundations',
      ],
    },
    {
      id: 'web-journey',
      period: 'Core Specialization',
      type: 'Learning Journey',
      title: 'Full-Stack Web Engineering Journey',
      institution: 'Self-Directed Study & Practice',
      description:
        'Progressed systematically from semantic HTML5, CSS3, and core JavaScript into component-driven React.js frontends and Node.js / Express.js backends with MongoDB.',
      highlights: [
        'Modern JavaScript (ES6+) & Async Patterns',
        'React.js Component Architecture & Hooks',
        'RESTful API Design with Express.js',
        'NoSQL Data Modeling with MongoDB & Mongoose',
      ],
    },
    {
      id: 'practical-builds',
      period: 'Applied Engineering',
      type: 'Practical Projects',
      title: 'Applied Systems & Full-Stack Prototypes',
      institution: 'Independent Development Practice',
      description:
        'Translating coursework and technical curiosity into structured web applications—including institutional fee/POS concepts, MERN CRUD architectures, and UI experiments.',
      highlights: [
        'End-to-end form validation & state management',
        'Responsive multi-device layouts',
        'Git & GitHub version-controlled workflows',
      ],
    },
    {
      id: 'certifications',
      period: 'Editable Slot',
      type: 'Certifications',
      title: 'Relevant Courses & Certifications',
      institution: 'Add Verified Credentials Here',
      description:
        'Dedicated timeline slot for completed technical courses, workshops, and verified certifications in Web Development, Python, or Machine Learning.',
      highlights: [
        'Editable: Full-Stack Web Development Coursework',
        'Editable: Python & Machine Learning Fundamentals',
        'Replace with certificate titles & issuing dates',
      ],
    },
  ] as TimelineItem[],

  services: [
    {
      id: 'frontend-dev',
      number: '01',
      title: 'Frontend Web Development',
      description:
        'Clean, high-craft user interfaces built with semantic HTML5, modern CSS3, JavaScript, and Tailwind CSS for fast, intuitive user journeys.',
      deliverables: ['Semantic Markup', 'Interactive UI States', 'Performance Optimization'],
      iconName: 'layout',
    },
    {
      id: 'fullstack-dev',
      number: '02',
      title: 'Full-Stack Web Development',
      description:
        'Cohesive end-to-end web applications uniting responsive React.js client experiences with Node.js, Express.js, and MongoDB backends.',
      deliverables: ['MERN Architecture', 'Database Modeling', 'End-to-End Integration'],
      iconName: 'layers',
    },
    {
      id: 'responsive-dev',
      number: '03',
      title: 'Responsive Website Development',
      description:
        'Adaptive layouts crafted intentionally for mobile phones, tablets, laptops, and wide desktop screens with accessible touch targets.',
      deliverables: ['Mobile-First Grids', 'Fluid Typography', 'Cross-Browser Fidelity'],
      iconName: 'smartphone',
    },
    {
      id: 'react-dev',
      number: '04',
      title: 'React.js Development',
      description:
        'Modular, maintainable React component systems featuring clean hooks, predictable state flows, and smooth motion choreography.',
      deliverables: ['Reusable Components', 'Client Routing & State', 'Motion Interactions'],
      iconName: 'code',
    },
    {
      id: 'backend-api',
      number: '05',
      title: 'Backend API Development',
      description:
        'Structured RESTful APIs powered by Node.js, Express.js, and Mongoose with clean validation, error handling, and database schemas.',
      deliverables: ['REST Endpoints', 'Mongoose Schemas', 'Request Validation'],
      iconName: 'server',
    },
  ] as ServiceItem[],

  contact: {
    /**
     * Configure VITE_FORMSPREE_ENDPOINT in your environment (or paste a Formspree endpoint URL here)
     * to enable direct online form submissions. If empty, the form validates input honestly
     * and offers mailto/clipboard options without simulating fake success.
     */
    formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  },
};

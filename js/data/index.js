/**
 * CONSOLIDATED DATA MODULE - Single Source of Truth
 * Replaces: data.js, portfolio-data.js, tactical-data.js
 * All portfolio data unified here with proper exports
 */

// ===== PROFILE INFO =====
export const PROFILE_INFO = {
  name: 'Sajid Islam',
  role: 'Data & Business Intelligence (BI) Analyst',
  heroText:
    'Data and Business Intelligence Analyst combining e-commerce operations, marketplace performance, reporting, data analysis, and workflow automation. Turning sales, fulfilment, and CRM data into clear analysis and automated reporting.',
  photo: 'img/profile.jpg',
  email: 'sajid.islam.chowdhury@gmail.com',
  whatsapp: '+880 1824-526054',
  telegram: 'https://t.me/+8801824526054',
  github: 'https://github.com/Sajid-ul-Islam',
  linkedin: 'https://www.linkedin.com/in/sajidislamchowdhury/',
  huggingface: 'https://huggingface.co/spaces/Sajid-ul-Islam/',
  kaggle: 'https://www.kaggle.com/saajiidi',
  detailedPortfolio: 'https://sajid-ul-islam.vercel.app/',
};

// ===== EDUCATION =====
export const EDUCATION = [
  {
    id: 'edu-1',
    institution: 'Academy of Business Professionals',
    degree: 'PGD - Data Science & Business Analytics',
    date: '2025',
    location: 'Dhaka, BD',
  },
  {
    id: 'edu-2',
    institution: 'North South University',
    degree: 'BSc - Computer Science & Engineering',
    date: '2019',
    location: 'Dhaka, BD',
  },
  {
    id: 'edu-3',
    institution: 'BAF Shaheen College Dhaka',
    degree: 'Higher Secondary Certificate (HSC) (Science)',
    date: '2013',
    location: 'Science Division',
  },
  {
    id: 'edu-4',
    institution: 'Uttara High School & College',
    degree: 'Secondary School Certificate (SSC) (Science)',
    date: '2011',
    location: 'Science Division',
  },
];

// ===== EXPERIENCES =====
export const EXPERIENCES = [
  {
    id: 'deencommerce',
    title: 'Business Analyst',
    company: 'DEEN Commerce',
    location: 'Dhaka, Bangladesh',
    startDate: 'Jan 2025',
    current: true,
    description:
      'Develop sales and business analysis dashboards alongside day-to-day sales and order-dispatch reporting systems supporting 1,000+ regular monthly orders and 1,500–2,000 monthly orders during campaigns.',
    highlights: [
      'Develop sales and business analysis dashboards alongside daily sales and order-dispatch reporting systems supporting 1,000+ regular monthly orders and 1,500–2,000 campaign monthly orders',
      'Analyze sales, order-fulfilment, and CRM data to support operational monitoring and management decision-making',
      'Automated recurring order-processing and reporting workflows—replacing manual address verification with a Pathao API address-normalization/validation pipeline and syncing courier customer ratings directly into the internal workspace',
      'Built automated daily sales and order-dispatch reporting pipelines to eliminate repetitive manual spreadsheet compilation across 1,000–2,000 monthly orders',
      'Collaborate cross-functionally across Sales, Creative, CRM, and Marketing teams and regularly present reports and recommendations to management',
    ],
    technologies: [
      'SQL',
      'Python',
      'Power BI',
      'Excel',
      'CRM Analytics',
      'API Automation',
      'Process Automation',
    ],
  },
  {
    id: 'thrivingskills',
    title: 'Mobile App Developer (Part-Time Contractual)',
    company: 'Thriving Skills',
    location: 'Contractual',
    startDate: 'Oct 2024',
    current: true,
    description:
      'Initiated the company mobile-app initiative and independently leads ongoing React Native e-learning app development through Android (APK) and iOS preview builds.',
    highlights: [
      'Initiated the company mobile-app initiative and contributed to defining its core features and application direction',
      'Leads ongoing app development using React Native and AI-agent-assisted coding workflows (https://github.com/Sajid-ul-Islam/thrivingskill.app)',
      'Built end-to-end e-learning features supporting course browsing, student enrollment, payment processing, learning materials, course progress tracking, and course watching/learning',
      'Completed both Android (APK) and iOS builds; currently in preview and testing ahead of planned store publication',
    ],
    technologies: ['React Native', 'JavaScript', 'TypeScript', 'E-Learning', 'AI-Assisted Dev'],
  },
  {
    id: 'daraz',
    title: 'Jr. Executive, Marketplace',
    company: 'Daraz Bangladesh',
    location: 'Bangladesh',
    startDate: 'Jan 2020',
    endDate: 'Jan 2022',
    description:
      'Supported seller acquisition and product acquisition, managing relationships with 150+ marketplace sellers (including 5+ Daraz Mall sellers) and driving campaign price optimization.',
    highlights: [
      'Managed relationships with 150+ marketplace sellers, including 5+ Daraz Mall sellers, supporting seller and product acquisition',
      'Worked with category-wise Key Account Managers (KAMs) and top sellers during campaigns on product-price optimization using seller stock levels and competitor prices',
      'Contributed to increasing team-wide seller acquisition average from 12–15 to 25–30 sellers per agent per month (2020 vs. 2021) via targeted follow-up with existing unverified sellers',
      'Ranked 4th in the 11.11 campaign (2021) and 3rd in 12.12 seller cost-optimization support among KAM teams',
    ],
    technologies: ['Marketplace Ops', 'Seller Acquisition', 'Price Optimization', 'KAM Support'],
  },
  {
    id: 'nztex',
    title: 'IT Executive, QC R&D',
    company: 'NZ TEX GROUP',
    location: 'Rupganj, Narayanganj',
    startDate: 'Feb 2024',
    endDate: 'May 2024',
    description:
      'Short-term role in the QC R&D function supporting technical and operational coordination.',
    highlights: [
      'Short-term role in the QC R&D function',
      'Supported R&D and QC reporting coordination before departing due to commute distance and environment readiness',
    ],
    technologies: ['IT Support', 'QC R&D', 'Reporting'],
  },
];

// ===== PROJECTS =====
export const PROJECTS = [
  {
    id: 'deen-mobile-app',
    title: 'DEEN Mobile App — Cross-Platform E-Commerce',
    description:
      'Full-featured cross-platform mobile e-commerce application engineered for iOS and Android. Features complete catalog browsing, search & filter, cart, checkout, order tracking, and push notifications.',
    company: 'DEEN Commerce',
    liveUrl: 'https://github.com/Sajid-ul-Islam/Cross_Ecom_Apps',
    githubUrl: 'https://github.com/Sajid-ul-Islam/Cross_Ecom_Apps',
    featured: true,
    technologies: ['React Native', 'Cross-Platform Mobile', 'TypeScript', 'E-Commerce', 'REST API'],
    category: 'web-app',
    caseStudy: {
      role: 'Lead Mobile Architect & Developer',
      timeline: '2025',
      company: 'DEEN Commerce',
      problem:
        'DEEN Commerce needed a unified, high-performing mobile shopping experience across both Android and iOS devices to improve mobile conversions.',
      solution:
        'Architected and built a cross-platform mobile e-commerce application with intuitive catalog navigation, resilient state management, and real-time order lifecycle tracking.',
      impact: [
        'Delivered complete cross-platform mobile e-commerce experience for Android & iOS.',
        'Streamlined customer checkout flow with secure order placement and order history.',
      ],
      metrics: [
        { label: 'Platform', value: 'Android & iOS' },
        { label: 'Repository', value: 'Cross_Ecom_Apps' },
      ],
    },
  },
  {
    id: 'deen-mobile-app-lite',
    title: 'DEEN Mobile App Lite — Capacitor Native Runtime',
    description:
      'High-speed, lightweight Capacitor-powered mobile application designed for instant load times, minimal memory consumption, and smooth distribution across modern mobile devices.',
    company: 'DEEN Commerce',
    liveUrl: 'https://github.com/Sajid-ul-Islam/deen-cap-app',
    githubUrl: 'https://github.com/Sajid-ul-Islam/deen-cap-app',
    featured: true,
    technologies: ['Capacitor', 'JavaScript', 'Mobile PWA', 'HTML5/CSS3', 'E-Commerce'],
    category: 'web-app',
    caseStudy: {
      role: 'Mobile Engineer & Performance Specialist',
      timeline: '2025',
      company: 'DEEN Commerce',
      problem:
        'Shoppers on entry-level smartphones and slower mobile networks needed an ultra-lightweight, rapid-loading storefront experience.',
      solution:
        'Engineered DEEN Mobile App Lite using Capacitor, bridging lightweight web assets with native mobile capabilities and instant caching.',
      impact: [
        'Slashed app launch latency and reduced memory footprint for budget devices.',
        'Enabled frictionless browsing and swift purchase flows on constrained networks.',
      ],
      metrics: [
        { label: 'Framework', value: 'Capacitor' },
        { label: 'Repository', value: 'deen-cap-app' },
      ],
    },
  },
  {
    id: 'deen-bi-intel',
    title: 'DEEN BI Intel & Ops Automation',
    description:
      'Sales and operational BI dashboards with automated daily sales, order-dispatch, and Pathao API address-validation pipelines supporting 1,000+ regular and 1,500–2,000 campaign monthly orders.',
    company: 'DEEN Commerce',
    featured: true,
    technologies: ['SQL', 'Python', 'Power BI', 'Excel', 'Pathao API', 'Process Automation'],
    category: 'bi-viz',
    caseStudy: {
      role: 'Business Analyst',
      timeline: '2025 - Present',
      company: 'DEEN Commerce',
      problem:
        'Daily sales, order-dispatch reporting, and manual address verification across 1,000–2,000 monthly orders required repetitive manual spreadsheet work.',
      solution:
        'Built automated daily sales and order-dispatch reporting pipelines, a Pathao API address-normalization/validation workflow, and courier rating sync into the internal workspace.',
      impact: [
        'Eliminated repetitive manual spreadsheet compilation across 1,000+ regular and 1,500–2,000 campaign monthly orders.',
        'Replaced manual address verification with automated Pathao API validation and courier rating sync.',
      ],
      metrics: [
        { label: 'Monthly Orders', value: '1,000–2,000' },
        { label: 'Reporting', value: 'Automated Daily' },
      ],
    },
  },
  {
    id: 'huggingface-space',
    title: 'Global Economical Analytics (Hugging Face)',
    description:
      'PGD capstone web application displaying global economic KPIs by country and organization, implementing machine learning models and interactive data analytics tools.',
    liveUrl: 'https://huggingface.co/spaces/Sajid-ul-Islam/Global-Economical-Analytics',
    featured: true,
    technologies: ['Python', 'Hugging Face', 'Machine Learning', 'Plotly', 'Data Analytics'],
    category: 'bi-viz',
    caseStudy: {
      role: 'Data & BI Analyst',
      timeline: '2025',
      problem:
        'Comparing global economic KPIs across countries and organizations required unified interactive analytics and modeling.',
      solution:
        'Built and deployed Global Economical Analytics on Hugging Face Spaces with ML models and interactive KPI comparisons.',
      impact: [
        'Delivered country- and organization-level macroeconomic KPI exploration.',
        'Completed as the Postgraduate Diploma (PGD) project in Data Science & Business Analytics.',
      ],
      metrics: [
        { label: 'Hosting', value: 'Hugging Face' },
        { label: 'Domain', value: 'Macro-Economics' },
      ],
    },
  },
  {
    id: 'thriving-skills-app',
    title: 'Thriving Skills Mobile App — Learning Platform',
    description:
      'Dedicated mobile e-learning application empowering learners with on-the-go course discovery, interactive skill development modules, and structured student progress tracking.',
    company: 'Thriving Skills',
    liveUrl: 'https://github.com/Sajid-ul-Islam/thrivingskill.app',
    githubUrl: 'https://github.com/Sajid-ul-Islam/thrivingskill.app',
    featured: true,
    technologies: ['Mobile App', 'JavaScript', 'E-Learning', 'UI/UX', 'REST API'],
    category: 'web-app',
    caseStudy: {
      role: 'Mobile Developer & Product Associate',
      timeline: '2023 - 2024',
      company: 'Thriving Skills',
      problem:
        'Learners needed a dedicated mobile interface to access training courses, track course milestones, and engage with learning content on the go.',
      solution:
        'Developed the Thriving Skills Mobile App, providing a clean mobile learning interface with structured modules and learner profile dashboards.',
      impact: [
        'Expanded online training reach to mobile-first students.',
        'Enhanced student engagement and course completion tracking.',
      ],
      metrics: [
        { label: 'Domain', value: 'EdTech' },
        { label: 'Repository', value: 'thrivingskill.app' },
      ],
    },
  },
  {
    id: 'streamlit-hub',
    title: 'Streamlit Prototype Projects',
    description:
      'A centralized prototype command center for 10+ operational data apps, including inventory trackers, sales dashboards, and automation tools.',
    liveUrl: 'https://share.streamlit.io/user/saajiidi',
    featured: true,
    technologies: ['Python', 'Streamlit', 'Automation', 'Data Ops'],
    category: 'automation',
    caseStudy: {
      role: 'Data & BI Analyst',
      timeline: '2024 - 2025',
      problem:
        'Operational tools and client trackers were scattered, causing high latency in access.',
      solution:
        'Developed a centralized Streamlit App Hub to catalog and launch 10+ data-ops utilities from a single interface.',
      impact: [
        'Reduced application access latency by 50%.',
        'Standardized data access patterns for operational business analytics.',
      ],
      metrics: [
        { label: 'Apps Hosted', value: '10+' },
        { label: 'Tech Stack', value: 'Python / Streamlit' },
      ],
    },
  },
];

// ===== SKILL GROUPS =====
export const SKILL_GROUPS = [
  {
    name: 'Data Analysis & BI',
    skills: [
      { name: 'SQL', category: 'Language', icon: 'fas fa-database', level: 90 },
      { name: 'Python', category: 'Language', icon: 'fab fa-python', level: 90 },
      { name: 'Power BI', category: 'BI', icon: 'fas fa-chart-bar', level: 88 },
      { name: 'DAX', category: 'BI', icon: 'fas fa-calculator', level: 85 },
      { name: 'Tableau', category: 'BI', icon: 'fas fa-chart-pie', level: 84 },
      { name: 'Pandas', category: 'Data', icon: 'fas fa-table', level: 88 },
      { name: 'NumPy', category: 'Data', icon: 'fas fa-square-root-alt', level: 84 },
      { name: 'Plotly', category: 'Visualization', icon: 'fas fa-chart-line', level: 85 },
    ],
  },
  {
    name: 'Reporting & Operations',
    skills: [
      { name: 'Microsoft Excel', category: 'Reporting', icon: 'fas fa-file-excel', level: 90 },
      { name: 'Google Sheets', category: 'Reporting', icon: 'fas fa-table', level: 88 },
      { name: 'CRM Analysis', category: 'Business', icon: 'fas fa-users', level: 86 },
      { name: 'Process Automation', category: 'Ops', icon: 'fas fa-cogs', level: 88 },
    ],
  },
  {
    name: 'Application & Integration',
    skills: [
      { name: 'React Native', category: 'Mobile', icon: 'fab fa-react', level: 85 },
      { name: 'JavaScript', category: 'Language', icon: 'fab fa-js', level: 84 },
      { name: 'TypeScript', category: 'Language', icon: 'fas fa-code', level: 82 },
      { name: 'React / Next.js', category: 'Web', icon: 'fab fa-react', level: 82 },
      { name: 'API Integration', category: 'Integration', icon: 'fas fa-plug', level: 86 },
      { name: 'Git/GitHub', category: 'DevOps', icon: 'fab fa-git-alt', level: 85 },
    ],
  },
  {
    name: 'AI & Databases',
    skills: [
      { name: 'AI-Assisted Dev', category: 'AI', icon: 'fas fa-robot', level: 86 },
      { name: 'PostgreSQL', category: 'DB', icon: 'fas fa-database', level: 82 },
      { name: 'MySQL', category: 'DB', icon: 'fas fa-database', level: 80 },
      { name: 'SQLite', category: 'DB', icon: 'fas fa-database', level: 82 },
    ],
  },
];

// ===== BLOG POSTS =====
export const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'Optimizing Retail BI: A Daraz Case Study',
    date: 'Oct 12, 2024',
    excerpt:
      'Deep dive into how we increased partner acquisitions by 50% using automated funnel tracking.',
    tags: ['BI', 'Case Study', 'Growth'],
    url: 'https://www.linkedin.com/pulse/optimizing-retail-bi-daraz-case-study-sajid-islam/',
  },
  {
    id: 'blog-2',
    title: 'Python for Automation: Pinterest Scrapers',
    date: 'Sep 05, 2024',
    excerpt: 'Technical walkthrough of building mass-image downloaders for dataset creation.',
    tags: ['Python', 'Automation', 'NLP'],
    url: 'https://www.linkedin.com/pulse/python-automation-pinterest-scrapers-sajid-islam/',
  },
  {
    id: 'blog-3',
    title: 'Modern Dashboards: Beyond Aesthetics',
    date: 'Aug 20, 2024',
    excerpt: 'Why readability wins over flashy animations when building mission-critical tools.',
    tags: ['Data Viz', 'UI/UX', 'Analytics'],
    url: 'https://www.linkedin.com/pulse/modern-dashboards-beyond-aesthetics-sajid-islam/',
  },
];

// ===== LEARNING ITEMS =====
export const LEARNING_ITEMS = [
  { name: 'Large Language Models (LLMs)', category: 'AI', progress: 78 },
  { name: 'AI Agents & Agentic Workflows', category: 'AI', progress: 75 },
  { name: 'Retrieval-Augmented Generation (RAG)', category: 'AI', progress: 80 },
  { name: 'Product Analytics & Management', category: 'Product', progress: 70 },
  { name: 'Cloud Technologies', category: 'DevOps', progress: 65 },
  { name: 'System Design', category: 'Engineering', progress: 60 },
];

// ===== STATS =====
export const STATS = [
  { label: 'Years Experience', value: 6, suffix: '+', accent: false },
  { label: 'Projects Completed', value: 15, suffix: '+', accent: true },
  { label: 'Publications', value: 3, suffix: '+', accent: false },
  { label: 'Certifications', value: 10, suffix: '+', accent: false },
];

// ===== GAMING DATA =====
export const GAMING = {
  stats: [
    { label: 'HOURS_LOGGED', value: '2400+' },
    { label: 'STRATEGY_MASTERY', value: 'ELITE' },
    { label: 'SERVER_RANK', value: '#12' },
  ],
  favorites: [
    { name: 'Red Dead Redemption 2', category: 'Masterpiece' },
    { name: 'God of War Ragnarok', category: 'Storytelling' },
    { name: 'FC24 / FIFA', category: 'Competitive' },
    { name: 'Ghost of Tsushima', category: 'Visuals' },
  ],
};

// ===== FILE TREE =====
export const FILE_TREE = [
  {
    id: 'explorer',
    label: 'EXPLORER',
    isOpen: true,
    items: [
      {
        id: 'sajid-ul-islam-site',
        label: 'Sajid-ul-Islam.github.io',
        href: 'https://sajid-ul-islam.github.io/',
        icon: 'globe',
        extension: 'link',
      },
    ],
  },
  {
    id: 'portfolio',
    label: 'PORTFOLIO',
    isOpen: true,
    items: [
      { id: 'home', label: 'Welcome', href: '/', icon: 'home', extension: 'tsx' },
      {
        id: 'experience',
        label: 'Experience',
        href: '#experience',
        icon: 'briefcase',
        extension: 'tsx',
      },
      { id: 'skills', label: 'Skills', href: '#skills', icon: 'code', extension: 'json' },
      { id: 'projects', label: 'Projects', href: '#projects', icon: 'folder', extension: 'tsx' },
      {
        id: 'education',
        label: 'Education',
        href: '#education',
        icon: 'graduation-cap',
        extension: 'tsx',
      },
      { id: 'contact', label: 'Contact', href: '#contact', icon: 'mail', extension: 'tsx' },
    ],
  },
  {
    id: 'hobbies',
    label: 'HOBBIES',
    isOpen: false,
    items: [
      { id: 'favorites', label: 'Favorites', href: '#hobbies', icon: 'star', extension: 'tsx' },
      { id: 'gaming', label: 'Gaming', href: '#hobbies', icon: 'gamepad-2', extension: 'tsx' },
      { id: 'blogs', label: 'Blogs', href: '#blogs', icon: 'book-open', extension: 'md' },
    ],
  },
  {
    id: 'more',
    label: 'MORE',
    isOpen: false,
    items: [
      {
        id: 'learning',
        label: 'Learning',
        href: '#learning',
        icon: 'graduation-cap',
        extension: 'tsx',
      },
      { id: 'startup', label: 'Startup', href: '#projects', icon: 'rocket', extension: 'tsx' },
    ],
  },
];

// ===== SOCIAL LINKS =====
export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sajidislamchowdhury/',
    icon: 'linkedin',
    color: '#0077b5',
  },
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/Sajid-ul-Islam',
    icon: 'github',
    color: '#333333',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    url: 'https://wa.me/+8801824526054',
    icon: 'message-circle',
    color: '#25D366',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    url: 'https://t.me/+8801824526054',
    icon: 'send',
    color: '#0088cc',
  },
  {
    id: 'resume',
    name: 'Resume',
    url: 'https://sajid-ul-islam.github.io/resume.html',
    icon: 'file-text',
    color: '#da552f',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    url: 'https://huggingface.co/Sajid-ul-Islam',
    icon: 'robot',
    color: '#FFD21E',
  },
];

// ===== AI BOT LOCAL INTEL =====
export const LOCAL_INTEL = {
  profile: `${PROFILE_INFO.name}. Data & Business Intelligence (BI) Analyst based in Dhaka, Bangladesh. Currently Business Analyst at DEEN Commerce (sales/order-fulfilment BI dashboards and Pathao API workflow automation across 1,000–2,000 monthly orders) and part-time Mobile App Developer at Thriving Skills; ex-Jr. Executive, Marketplace at Daraz Bangladesh.`,
  experience: EXPERIENCES.map(
    (exp) =>
      `${exp.title} @ ${exp.company} (${exp.startDate} - ${exp.endDate || 'Present'}) — ${exp.highlights?.[0] || exp.description}`,
  ),
  education: EDUCATION.map((edu) => `${edu.degree} @ ${edu.institution} (${edu.date})`),
  skills: SKILL_GROUPS.flatMap((g) => g.skills.map((s) => s.name)).join(', '),
  projects: PROJECTS.map((p) => `${p.title} — ${p.description}`),
  certifications:
    'PGD in Data Science & Business Analytics (ABP, 2025), BSc in Computer Science & Engineering (North South University, 2019), Research Publication in ICT4SD 2020.',
  learning: LEARNING_ITEMS.map((l) => `${l.name} — ${l.progress}% progress`),
  contact: {
    email: PROFILE_INFO.email,
    whatsapp: PROFILE_INFO.whatsapp,
    telegram: PROFILE_INFO.telegram,
    github: PROFILE_INFO.github,
    linkedin: PROFILE_INFO.linkedin,
    kaggle: PROFILE_INFO.kaggle,
    huggingface: PROFILE_INFO.huggingface,
  },
  availability:
    'Targeting Data Analyst and Business Intelligence (BI) Analyst roles involving data analysis, BI reporting, dashboard development, operational analytics, and data-driven business improvement.',
  gaming: `Favorite games: ${GAMING.favorites.map((g) => g.name).join(', ')}. ${GAMING.stats[0]?.value || '2400+'} hours logged.`,
};

// ===== BACKWARD COMPATIBILITY =====
// Maintain the DATA object for legacy code
export const DATA = {
  projects: PROJECTS,
  blogPosts: BLOG_POSTS,
  learningItems: LEARNING_ITEMS,
  gaming: GAMING,
  fileTreeData: FILE_TREE,
  socialLinks: SOCIAL_LINKS,
  skillGroups: SKILL_GROUPS,
  experiences: EXPERIENCES,
  stats: STATS,
};

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

// ===== PORTFOLIO DATA PROVIDER =====
export const PortfolioData = {
  _data: null,

  async load() {
    if (this._data) return this._data;

    try {
      localStorage.removeItem('portfolio-data-cache');
    } catch {
      // Storage can be unavailable in restricted browser modes.
    }

    this._data = {
      info: { ...PROFILE_INFO },
      education: cloneData(EDUCATION),
      experiences: cloneData(EXPERIENCES),
      projects: cloneData(PROJECTS),
      skills: cloneData(SKILL_GROUPS),
      blogs: cloneData(BLOG_POSTS),
      learning: cloneData(LEARNING_ITEMS),
      gaming: cloneData(GAMING),
      fileTree: cloneData(FILE_TREE),
    };

    return this._data;
  },

  getInfo() {
    return this._data?.info || PROFILE_INFO;
  },
  getExperiences() {
    return this._data?.experiences || EXPERIENCES;
  },
  getEducation() {
    return this._data?.education || EDUCATION;
  },
  getSkills() {
    return this._data?.skills || SKILL_GROUPS;
  },
  getProjects() {
    return this._data?.projects || PROJECTS;
  },
  getBlogPosts() {
    return this._data?.blogs || BLOG_POSTS;
  },
  getLearning() {
    return this._data?.learning || LEARNING_ITEMS;
  },
  getGaming() {
    return this._data?.gaming || GAMING;
  },
  getFileTree() {
    return this._data?.fileTree || FILE_TREE;
  },
};

if (typeof window !== 'undefined') {
  window.PortfolioData = PortfolioData;
}

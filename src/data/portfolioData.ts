import { ProjectItem, SkillItem, LearningItem, InternshipItem, CertificationItem } from '../types';
import inkspaceImg from '../assets/images/project_inkspace_1793341900638.jpg';
import taskflowImg from '../assets/images/project_taskflow_1796386164308.jpg';
import iplBookingImg from '../assets/images/project_ipl_booking_1793341901833.jpg';
import graphicEditorImg from '../assets/images/project_graphic_editor_1796386165443.jpg';

export const PERSONAL_INFO = {
  name: 'Poornima A.',
  handle: 'POORNIMA.EXE',
  version: 'v2.026',
  role: 'B.Tech Artificial Intelligence and Machine Learning Student',
  university: 'REVA University',
  degree: 'B.Tech Artificial Intelligence and Machine Learning',
  duration: '2025–2029',
  cgpa: '8.85',
  bio: 'Second-year B.Tech Artificial Intelligence and Machine Learning student at REVA University in Bengaluru. Focused on building strong foundations in Python, C, and data structures alongside full-stack web development using React, Node.js, Express.js, MySQL, and Supabase.',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Poornima_A_Resume.pdf',
  social: {
    github: 'https://github.com/Poornima8147',
    linkedin: 'https://linkedin.com/in/poornima-a-80133b384',
    email: 'purinimaaa@gmail.com',
    phone: '+91 8147838535',
  },
  location: 'Bengaluru, Karnataka, India',
  status: 'Second-Year B.Tech AI & ML Student · Open to Internships',
};

export const SKILLS_LIST: SkillItem[] = [
  {
    name: 'Python',
    category: 'Languages',
    proficiencyLabel: 'Primary Language',
    description: 'Object-oriented programming, data structures, data analysis libraries, scripting, and foundational AI/ML problem solving.',
    experienceContext: 'Applied in coursework, Udemy Data Structures in Python, and Python for Data Science certifications.',
  },
  {
    name: 'C',
    category: 'Languages',
    proficiencyLabel: 'Core Language',
    description: 'Procedural programming, pointers, memory fundamentals, recursion, and algorithmic problem solving.',
    experienceContext: 'Used to build strong computer science fundamentals and structured problem-solving logic.',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    proficiencyLabel: 'Core Web',
    description: 'Modern ES6+ syntax, asynchronous programming, DOM manipulation, event handling, and interactive client-side logic.',
    experienceContext: 'Powers interactive frontend applications, backend APIs, and HTML5 Canvas graphics.',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    proficiencyLabel: 'Markup Standard',
    description: 'Semantic HTML5 structure, accessible form markup, metadata configuration, and responsive page foundations.',
    experienceContext: 'Used across all web applications and interactive browser interfaces.',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    proficiencyLabel: 'Styling & Layout',
    description: 'Modern CSS3, Flexbox, CSS Grid, responsive media queries, transitions, and polished dark-theme styling.',
    experienceContext: 'Used to design responsive layouts and visually structured user interfaces.',
  },
  {
    name: 'React',
    category: 'Frontend',
    proficiencyLabel: 'UI Framework',
    description: 'Component-based architecture, React hooks, state management, conditional rendering, and modular SPA design.',
    experienceContext: 'Used in full-stack web projects like InkSpace and TaskFlow for dynamic user interfaces.',
  },
  {
    name: 'Node.js',
    category: 'Backend & APIs',
    proficiencyLabel: 'Server Runtime',
    description: 'JavaScript server runtime environment for building scalable backend services, routing, and data handling.',
    experienceContext: 'Used to build backend servers and connect web applications with relational and cloud databases.',
  },
  {
    name: 'Express.js',
    category: 'Backend & APIs',
    proficiencyLabel: 'Web Framework',
    description: 'Lightweight Node.js framework for structured routing, middleware pipelines, request validation, and API endpoints.',
    experienceContext: 'Powers server-side endpoints and CRUD operations in full-stack applications.',
  },
  {
    name: 'REST APIs',
    category: 'Backend & APIs',
    proficiencyLabel: 'API Architecture',
    description: 'Designing and consuming RESTful HTTP endpoints (GET, POST, PUT, DELETE) with JSON payloads and status handling.',
    experienceContext: 'Connects React frontends with Express.js backend services and databases.',
  },
  {
    name: 'MySQL',
    category: 'Databases',
    proficiencyLabel: 'RDBMS',
    description: 'Relational database schema design, SQL queries, joins, primary/foreign keys, and structured data persistence.',
    experienceContext: 'Used for managing structured records in full-stack web and booking system projects.',
  },
  {
    name: 'Supabase',
    category: 'Databases',
    proficiencyLabel: 'Backend-as-a-Service',
    description: 'PostgreSQL-backed cloud database platform, authentication integration, and real-time or RESTful data access.',
    experienceContext: 'Used for modern web application persistence and streamlined backend workflows.',
  },
  {
    name: 'Git',
    category: 'CS & Tools',
    proficiencyLabel: 'Version Control',
    description: 'Distributed version control, branching, staging, clean commit history, and collaborative merge workflows.',
    experienceContext: 'Maintains organized development workflows across academic and personal projects.',
  },
  {
    name: 'GitHub',
    category: 'CS & Tools',
    proficiencyLabel: 'Code Hosting',
    description: 'Remote repository hosting, issue tracking, pull requests, and project documentation.',
    experienceContext: 'Used to publish, manage, and collaborate on software projects.',
  },
  {
    name: 'Data Structures',
    category: 'CS & Tools',
    proficiencyLabel: 'Core CS',
    description: 'Arrays, linked lists, stacks, queues, trees, hash maps, searching, and sorting algorithms.',
    experienceContext: 'Strengthened through university coursework and Udemy Data Structures in Python.',
  },
  {
    name: 'Problem Solving',
    category: 'CS & Tools',
    proficiencyLabel: 'Analytical Skill',
    description: 'Breaking down complex requirements into modular logic, debugging systematically, and optimizing solutions.',
    experienceContext: 'Applied daily across algorithmic challenges, debugging, and application development.',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'inkspace',
    title: 'InkSpace',
    subtitle: 'Full-Stack Blog Application',
    description: 'A full-stack blogging application enabling users to write, publish, browse, and manage articles through a clean, responsive interface backed by REST APIs.',
    detailedDescription: 'InkSpace is a full-stack blog application built to support seamless content creation and reading. It pairs a structured React frontend with a Node.js and Express.js backend and MySQL persistence so users can publish posts, browse articles, and organize content cleanly.',
    category: 'fullstack',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs'],
    image: inkspaceImg,
    githubUrl: 'https://github.com/Poornima8147',
    features: [
      'Create, read, update, and manage blog posts with structured API routes',
      'Clean reading layout with clear typography and responsive spacing',
      'RESTful Express.js backend connected to structured database tables',
      'Responsive user interface designed for desktop and mobile browsers',
    ],
    techStack: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST APIs', 'CSS'],
    role: 'Full-Stack Developer',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Task Management Application',
    description: 'A task management web application designed to help users create tasks, organize priorities, and track progress across daily workflows.',
    detailedDescription: 'TaskFlow streamlines personal and team productivity by organizing tasks into clear workflow states. Built with React and modern web tooling, it supports creating, updating, categorizing, and tracking tasks with persistent backend storage.',
    category: 'fullstack',
    tags: ['React', 'JavaScript', 'Node.js', 'Supabase', 'REST APIs'],
    image: taskflowImg,
    githubUrl: 'https://github.com/Poornima8147',
    features: [
      'Create, edit, and organize tasks by status and priority',
      'Clean workflow board and task list organization',
      'Persistent data storage with structured API integration',
      'Responsive design tailored for smooth everyday productivity',
    ],
    techStack: ['React', 'JavaScript', 'Node.js', 'Express.js', 'Supabase', 'CSS'],
    role: 'Full-Stack Developer',
  },
  {
    id: 'ipl-booking',
    title: 'IPL Ticket Booking System',
    subtitle: 'Match & Seat Reservation Web Application',
    description: 'An interactive ticket booking web application for IPL cricket matches featuring match listings, stand selection, and booking summary calculation.',
    detailedDescription: 'The IPL Ticket Booking System lets users browse scheduled cricket matches, select stadium stands and seat quantities, review ticket pricing tiers, and generate a clear booking summary through an intuitive interface.',
    category: 'web',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'MySQL'],
    image: iplBookingImg,
    githubUrl: 'https://github.com/Poornima8147',
    features: [
      'Upcoming match schedule browsing with venue and team details',
      'Stadium stand and seat selection with dynamic price calculation',
      'Structured booking flow from match selection to confirmation summary',
      'Responsive layout built for smooth interaction across screen sizes',
    ],
    techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
    role: 'Web Developer',
  },
  {
    id: '2d-graphic-editor',
    title: '2D Graphic Editor',
    subtitle: 'Interactive Canvas Drawing & Shape Editor',
    description: 'A browser-based 2D graphic editor built with HTML5 Canvas and JavaScript for drawing geometric shapes, customizing colors, and editing canvas elements.',
    detailedDescription: 'The 2D Graphic Editor provides an interactive drawing workspace in the browser using the HTML5 Canvas API. Users can draw and arrange 2D shapes, customize stroke and fill colors, and manipulate visual elements with clean UI controls.',
    category: 'graphics',
    tags: ['JavaScript', 'HTML', 'CSS', 'Data Structures'],
    image: graphicEditorImg,
    githubUrl: 'https://github.com/Poornima8147',
    features: [
      'Interactive 2D canvas workspace for drawing lines and geometric shapes',
      'Color, stroke width, and tool selection controls',
      'Structured object state handling for managing drawn elements',
      'Clean, responsive editor toolbar and canvas layout',
    ],
    techStack: ['HTML5 Canvas', 'JavaScript', 'CSS', 'Data Structures'],
    role: 'Developer',
  },
];

export const EDUCATION_DATA = {
  institution: 'REVA University',
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Artificial Intelligence and Machine Learning',
  duration: '2025–2029',
  cgpa: '8.85',
  currentStatus: 'Second-Year Undergraduate Student (2025–2029)',
  location: 'Bengaluru, Karnataka, India',
  courseworkHighlights: [
    'Data Structures & Problem Solving',
    'Programming in C & Python',
    'Database Management Systems (MySQL)',
    'Artificial Intelligence & Machine Learning Foundations',
    'Web Technologies (HTML, CSS, JavaScript)',
    'Discrete Mathematics & Linear Algebra',
  ],
  academicPhilosophy: 'Combining strong foundations in Artificial Intelligence, Machine Learning, and Data Structures with practical full-stack software development.',
};

export const INTERNSHIP_DATA: InternshipItem = {
  organization: 'Codomax',
  title: 'Internship at Codomax',
  summary: 'Completed an internship at Codomax, gaining hands-on exposure to practical software development workflows, problem solving, and real-world project collaboration.',
  focusAreas: [
    'Applied programming and web development fundamentals in a practical team setting',
    'Practiced structured problem solving, debugging, and clean code habits',
    'Collaborated using version control workflows with Git and GitHub',
  ],
};

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    title: 'Data Analysis with Python',
    category: 'Data Science & Python',
  },
  {
    title: 'Data Visualization with Python',
    category: 'Data Science & Python',
  },
  {
    title: 'Python 101 for Data Science',
    category: 'Data Science & Python',
  },
  {
    title: 'Data Structures in Python',
    provider: 'Udemy',
    category: 'Computer Science',
  },
  {
    title: 'Ignite India 5.0 Program',
    category: 'Professional Development',
  },
];

export const CURRENTLY_LEARNING: LearningItem[] = [
  {
    topic: 'Machine Learning & Applied AI Foundations',
    category: 'AI & Machine Learning',
    summary: 'Building core skills in supervised learning, data preprocessing, and model evaluation alongside second-year B.Tech coursework.',
    status: 'In Progress',
  },
  {
    topic: 'Full-Stack Web Development & REST APIs',
    category: 'Software Engineering',
    summary: 'Strengthening backend engineering skills with Node.js, Express.js, MySQL, Supabase, and clean RESTful API design.',
    status: 'In Progress',
  },
  {
    topic: 'Data Structures & Problem Solving',
    category: 'Computer Science',
    summary: 'Practicing algorithmic thinking, recursion, trees, graphs, and time-complexity optimization in Python and C.',
    status: 'Deep Dive',
  },
  {
    topic: 'Interactive Web & Canvas Graphics',
    category: 'Frontend Engineering',
    summary: 'Exploring responsive UI architecture in React and interactive browser rendering with HTML5 Canvas.',
    status: 'Experimenting',
  },
];

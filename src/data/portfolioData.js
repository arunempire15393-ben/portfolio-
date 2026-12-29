// Edit this single file to update all portfolio content in the future.

export const PROFILE = {
  name: 'ARUNKUMAR G',
  role: 'Full Stack Developer | MERN Stack',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'arunempire15393@gmail.com',
  githubDisplay: 'github.com/arunempire15393-ben',
  githubUrl: 'https://github.com/arunempire15393-ben',
  summary:
    'Computer Science Engineering graduate and certified MERN Stack developer trained in MongoDB, Express.js, React.js and Node.js. Skilled in building responsive web applications with HTML5, CSS3, Tailwind CSS and JavaScript, and in developing REST APIs and database-driven full stack projects. Quick learner with strong problem-solving skills, seeking an entry-level Full Stack Developer or Web Developer role.',
  languages: 'Tamil (Fluent), English (Intermediate)',
  status: 'Open to Entry-Level Full Stack / Web Roles',
};

export const SKILL_CATS = ['ALL', 'Frontend', 'Backend', 'Database', 'Tools'];

export const SKILLS = [
  { name: 'REACT.JS / HTML5 / CSS3', pct: 92, cat: 'Frontend', detail: 'Responsive Web Design, Flexbox, Component UI' },
  { name: 'TAILWIND CSS', pct: 90, cat: 'Frontend', detail: 'Utility-first responsive layouts & styling' },
  { name: 'JAVASCRIPT (ES6+)', pct: 90, cat: 'Frontend', detail: 'Modern async JS, DOM & client/server logic' },
  { name: 'NODE.JS / EXPRESS.JS', pct: 88, cat: 'Backend', detail: 'Server-side logic & RESTful API development' },
  { name: 'MONGODB', pct: 85, cat: 'Database', detail: 'Database-driven full stack data modeling' },
  { name: 'FIREBASE AUTH & CLOUD', pct: 84, cat: 'Database', detail: 'Secure login, user management & data handling' },
  { name: 'GIT / GITHUB / VS CODE', pct: 88, cat: 'Tools', detail: 'Version control & daily developer workflow' },
];

// Update repoUrl with your exact GitHub repository URLs
export const PROJECTS = [
  {
    id: 'school',
    title: 'SMART SCHOOL MANAGEMENT SYSTEM',
    subtitle: 'MERN Stack, Firebase (MongoDB, Express.js, React.js, Node.js)',
    badge: 'MERN + FIREBASE',
    repoUrl: ' https://github.com/arunempire15393-ben/school-dairy-',
    bullets: [
      'Developed a full stack web application to manage school data such as students, staff and records.',
      'Created REST APIs with Node.js and Express.js and stored data in MongoDB.',
      'Implemented secure user authentication and login using Firebase Authentication.',
      'Integrated Firebase services with the application for user management and data handling.',
      'Designed a responsive React.js user interface for easy navigation and data entry.',
    ],
  },
  {
    id: 'bulkmail',
    title: 'BULK MAIL APPLICATION',
    subtitle: 'JavaScript, Node.js, Express.js',
    badge: 'NODE + EXPRESS',
    repoUrl: 'https://github.com/arunempire15393-ben/bulkmail',  
    bullets: [
      'Built a web application to send emails to multiple recipients at once.',
      'Developed server-side logic with Node.js and Express.js to process and send mails in bulk.',
    ],
  },
];

export const ACADEMY = [
  {
    period: '2022 – 2026',
    degree: 'B.E. Computer Science Engineering',
    institution: 'United Institute of Technology',
    desc: 'Bachelor of Engineering in Computer Science Engineering.',
  },
  {
    period: '2017 – 2020',
    degree: 'Diploma in Computer Engineering',
    institution: 'Nanjiah Lingammal Polytechnic College',
    desc: 'Three-year Diploma in Computer Engineering.',
  },
];

export const CERTIFICATES = [
  {
    title: 'FULL STACK MERN DEVELOPMENT BOOTCAMP (4 MONTHS)',
    org: 'EMC (Error Makes Clever) • November 2026',
    tag: 'COURSE',
    detail: 'Completed intensive training in MongoDB, Express.js, React.js and Node.js covering front end development, REST API development and database integration.',
  },
  {
    title: 'DATABASE INTERNSHIP TRAINEE',
    org: 'Vrutsam Technologies Pvt. Ltd. • February 2025',
    tag: 'INTERNSHIP',
    detail: 'Gained practical exposure to database concepts and the workflow of an IT company.',
  },
];

export const LOADOUT_ITEMS = [
  { name: 'REACT.JS', sub: 'Frontend UI', desc: 'Component-driven responsive interfaces', angle: -90 },
  { name: 'NODE.JS', sub: 'Runtime', desc: 'Scalable server-side JavaScript logic', angle: -45 },
  { name: 'EXPRESS.JS', sub: 'Backend API', desc: 'RESTful APIs & bulk mail routing', angle: 0 },
  { name: 'MONGODB', sub: 'NoSQL DB', desc: 'Document storage for full stack apps', angle: 45 },
  { name: 'FIREBASE', sub: 'Auth & Cloud', desc: 'Secure authentication & user handling', angle: 90 },
  { name: 'JAVASCRIPT', sub: 'ES6+ Core', desc: 'Full stack language across client & server', angle: 135 },
  { name: 'TAILWIND', sub: 'CSS3 / UI', desc: 'Responsive design, HTML5 & Flexbox', angle: 180 },
  { name: 'GIT / GITHUB', sub: 'Dev Tools', desc: 'Version control & VS Code workflow', angle: -135 },
];

export const MENU_ITEMS = [
  { id: 'play3d', label: 'START GAME' },
  { id: 'about', label: 'ABOUT ME' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'academy', label: 'ACADEMY' },
  { id: 'certificates', label: 'CERTIFICATES' },
  { id: 'contact', label: 'CONTACT' },
  { id: 'exit', label: 'EXIT GAME' },
];

export const SCENE_META = {
  home: { bg: 'bg-home', location: 'FULL STACK DEVELOPER', objective: 'BUILD NEXT LEVEL DIGITAL EXPERIENCES', dot: [62, 48], route: '28,74 62,48 94,48 118,24' },
  about: { bg: 'bg-home', location: 'OCEAN DRIVE', objective: 'LEARN WHO YOU ARE DEALING WITH', dot: [94, 48], route: '28,74 62,48 94,48 112,30' },
  skills: { bg: 'bg-skills', location: 'PORT KELBRAY', objective: 'REVIEW UNLOCKED ABILITIES', dot: [28, 22], route: '28,74 28,48 28,22 62,22' },
  projects: { bg: 'bg-projects', location: 'MARINA BAYFRONT', objective: 'INSPECT THE COMPLETED BUILDS', dot: [108, 26], route: '62,74 62,48 94,48 108,26' },
<<<<<<< HEAD
   academy: { bg: 'bg-academy', location: 'CALLE SUNSET', objective: 'TRACE THE ACADEMIC FOUNDATION', dot: [62, 22], route: '28,74 62,74 62,48 62,22' },
=======
  academy: { bg: 'bg-academy', location: 'CALLE SUNSET', objective: 'TRACE THE ACADEMIC FOUNDATION', dot: [62, 22], route: '28,74 62,74 62,48 62,22' },
>>>>>>> e35300a33f2f332b511b5453a53418d4bdb9a118
  certificates: { bg: 'bg-skyline', location: 'DOWNTOWN', objective: 'REVIEW COURSE & INTERNSHIP CREDENTIALS', dot: [94, 74], route: '28,48 62,48 94,48 94,74' },
  contact: { bg: 'bg-contact', location: 'THE KEYS', objective: 'OPEN A DIRECT LINE OF CONTACT', dot: [114, 74], route: '28,74 62,74 94,74 114,74' },
};

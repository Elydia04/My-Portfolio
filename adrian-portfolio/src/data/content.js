export const profile = {
  name: 'Adrian Ortega',
  email: 'panggmeet2004@gmail.com',
  github: 'https://github.com/Elydia04',
  facebook: 'https://www.facebook.com/adrian.ortega.964326',
  leetcode: 'https://leetcode.com/u/Vnxmi8iu7W/',
  // Drop the finished PDF in /public with this exact name and the Download CV
  // button starts serving it. Until it exists the button prints this page's
  // resume section as a PDF instead. No other change needed.
  resumePath: '/Adrian-Ortega-CV.pdf',
}

export const projects = [
  {
    id: 'clinic-appointment',
    title: 'Clinic Appointments',
    repoName: 'Clinic-Appointment-System',
    category: 'Apps',
    language: 'JavaScript',
    image: '/projects/clinic-appointment.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/Clinic-Appointment-System',
    repo: 'https://github.com/Elydia04/Clinic-Appointment-System',
    site: 'https://clinic-appointment-system-dusky-gamma.vercel.app',
    summary: 'Patients book doctors; clinic staff approve, decline, and manage schedules.',
    details:
      'A full-stack booking app on Supabase. Patients browse doctors and request a time; staff manage doctors, availability, and approvals. Access rules live in the database itself, a scheduled job expires unanswered requests, and patients get in-app notifications with optional email through a Supabase Edge Function.',
    tech: ['React 19', 'Supabase', 'Zustand', 'React Router', 'Tailwind CSS'],
  },
  {
    id: 'shooting-game',
    title: 'Shooting Game',
    repoName: 'ShootingGame',
    category: 'Games',
    language: 'JavaScript',
    image: '/projects/shooting-game.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/ShootingGame',
    repo: 'https://github.com/Elydia04/ShootingGame',
    site: 'https://barilan.up.railway.app/',
    summary: 'Browser 3D first-person shooter with solo and multiplayer modes.',
    details:
      'Built with Three.js and Node.js. Fight 10 AI bots on procedural maps on your own, or join rooms over WebSockets with 6-character codes for up to 8 players. Movement, health, and hits are validated on the server with client-side prediction on top.',
    tech: ['Three.js', 'Node.js', 'WebSockets', 'JavaScript'],
  },
  {
    id: 'capfind',
    title: 'CapFind',
    repoName: 'CapFind',
    category: 'Apps',
    language: 'TypeScript',
    image: '/projects/capfind.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/CapFind',
    repo: 'https://github.com/Elydia04/CapFind',
    site: 'https://cap-find.vercel.app',
    summary: 'Clickable prototype that matches capstone students with real clients.',
    details:
      'A high-fidelity wireframe for an HCI course: students browse client project postings, apply, and message the client. Mock data only, built to demonstrate layout, navigation, and interaction states such as loading, toasts, and not-found pages, with a bottom tab bar on phones.',
    tech: ['React 19', 'TypeScript', 'React Router', 'Tailwind CSS'],
  },
  {
    id: 'colmenar-website',
    title: 'Villa Colmenar',
    repoName: 'Colmenar-Website',
    category: 'Web',
    language: 'TypeScript',
    image: '/projects/colmenar-website.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/Colmenar-Website',
    repo: 'https://github.com/Elydia04/Colmenar-Website',
    site: 'https://villacolmenar.vercel.app',
    summary: 'Resort website for Villa Colmenar, a natural spring water pool.',
    details:
      'A marketing site built with Next.js 16, React 19, and Tailwind CSS v4. Sections include a fullscreen hero, pool stats with count-up animation, an amenities card grid, and a photo gallery strip. Deployed on Vercel.',
    tech: ['Next.js', 'React 19', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'invoice-tracker',
    title: 'Invoice Tracker',
    repoName: 'email-management-system',
    category: 'Tools',
    language: 'Apps Script',
    image: null,
    files: ['00_Config.gs', '10_Lib.gs', '20_Identity.gs', '30_Sync.gs', '40_Extract.gs', '50_Router.gs', '60_Sheets.gs', '70_Probe.gs', '80_Tests.gs', '90_Main.gs'],
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/email-management-system',
    repo: 'https://github.com/Elydia04/email-management-system',
    site: null,
    summary: 'Pulls invoices out of Gmail and files them into Google Sheets automatically.',
    details:
      'A Google Apps Script that watches a Gmail label, extracts invoice number, dates, vendor, amount, currency, and tax (with OCR for PDF and image attachments), skips duplicates, and writes each one to a master ledger and a monthly tab. Anything uncertain is flagged for review instead of guessed.',
    tech: ['Google Apps Script', 'Gmail API', 'Google Sheets', 'clasp'],
  },
  {
    id: 'tdlaz',
    title: 'TDLAZ',
    repoName: 'lab4tdlaz',
    category: 'Apps',
    language: 'JavaScript',
    image: '/projects/tdlaz.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/lab4tdlaz',
    repo: 'https://github.com/Elydia04/lab4tdlaz',
    site: 'https://lab4tdlaz.vercel.app',
    summary: 'To-do dashboard with task groups, routing, and saved progress.',
    details:
      'A multi-page to-do app: a dashboard with totals, standalone to-dos, task groups, and a user guide. State lives in Zustand and persists to localStorage, and the Users and Developers pages load live data from the DummyJSON API through Axios with loading and error states.',
    tech: ['React 19', 'Zustand', 'Axios', 'React Router', 'Tailwind CSS'],
  },
  {
    id: 'kicks-bootstrap',
    title: 'KICKS Storefront',
    repoName: 'KICKS-Bootstrap',
    category: 'Web',
    language: 'HTML',
    image: '/projects/kicks-bootstrap.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/KICKS-Bootstrap',
    repo: 'https://github.com/Elydia04/KICKS-Bootstrap',
    site: 'https://kicks-bootstrap.vercel.app',
    summary: 'Sneaker store front-end built on the Bootstrap grid.',
    details:
      'A responsive storefront layout written with HTML, CSS, and Bootstrap. Practice work on Bootstrap components, the grid system, and responsive breakpoints. Deployed on Vercel.',
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'calculator-lab',
    title: 'Calculator Lab',
    repoName: 'CalculatorLab-',
    category: 'Apps',
    language: 'TypeScript',
    image: '/projects/calculator-lab.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/CalculatorLab-',
    repo: 'https://github.com/Elydia04/CalculatorLab-',
    site: 'https://ortegalalculatorlab.vercel.app/',
    summary: 'Calculator app built with React and TypeScript.',
    details:
      'A calculator that runs on component state and click handlers, written in React with TypeScript on a Vite build. Practice work on event handling and keeping UI state predictable.',
    tech: ['React', 'TypeScript', 'Vite'],
  },
  {
    id: 'todo-list',
    title: 'To-Do List',
    repoName: 'ToDoList',
    category: 'Apps',
    language: 'TypeScript',
    image: '/projects/to-do-list.webp',
    fallback: 'https://opengraph.githubassets.com/1/Elydia04/ToDoList',
    repo: 'https://github.com/Elydia04/ToDoList',
    site: 'https://ortega-to-do-list.vercel.app/',
    summary: 'To-do list app for practicing React state and forms.',
    details:
      'A task list built with React and TypeScript where adding, completing, and clearing items all run through component state. Deployed on Vercel.',
    tech: ['React', 'TypeScript', 'Vite'],
  },
]

export const filters = ['All', 'Apps', 'Web', 'Games', 'Tools']

// Counts used in the copy, so the text never drifts from the list above.
const numberWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
export const inWords = (n) => numberWords[n] ?? String(n)
export const liveCount = projects.filter((p) => p.site).length

export const skillGroups = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'] },
  { label: 'Backend & Data', items: ['Supabase', 'Node.js', 'MySQL', 'XML'] },
  { label: 'Languages', items: ['Python', 'Java', 'C++'] },
  { label: 'Environment & Tools', items: ['Git & GitHub', 'Vite', 'Vercel', 'Linux', 'Google Apps Script'] },
]

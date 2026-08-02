import type { LucideIcon } from 'lucide-react';

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  duration: string;
  achievements: string[];
  skillsUsed?: string[];
}

export interface ProjectEntry {
  name: string;
  technologies: string[];
  descriptionPoints: string[];
  githubLink?: string;
  secondaryGithubLink?: string;
  secondaryGithubLabel?: string;
  liveLink?: string;
  image?: string;
  dataAiHint?: string;
}

export interface EducationInstance {
  institution: string;
  degree: string;
  duration: string;
  gpa?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon?: LucideIcon | string }[];
}

export interface ContactLink {
  name: string;
  url: string;
  iconName: string;
}

export interface ResearchEntry {
  lab: string;
  role: string;
  supervisor: string;
  location: string;
  duration: string;
  description: string;
  labLink?: string;
}

export const resumeData = {
  name: "Siddhi Bhanushali",
  jobTitle: "Software Engineer",
  profilePicture: "https://avatars.githubusercontent.com/u/69195262?v=4",
  profilePictureAiHint: "professional portrait",
  introduction:
    "Software engineer focused on full-stack delivery across web and mobile: React and Next.js frontends, Node and Go services, Laravel and Python backends, and cloud-native pipelines. I care about reliable APIs, thoughtful UX, and shipping maintainable systems.",
  contact: {
    email: "bhanushali.sid@northeastern.edu",
    github: "https://github.com/siddhi-244",
    linkedin: "https://www.linkedin.com/in/siddhi-bhanushali/",
    twitter: "https://x.com/SiddhiBhan85884",
  },
  experience: [
    {
      company: "Clear Lakes Dental",
      role: "Software Engineer Intern",
      location: "Minneapolis–St. Paul, MN",
      duration: "June 2026 – Present",
      achievements: [],
    },
    {
      company: "Sellergize Web Technology Services",
      role: "Software Developer",
      location: "Mumbai, India",
      duration: "June 2023 – July 2025",
      achievements: [
        "Built an AI-assisted web data acquisition platform (Python, Laravel, Selenium, OpenAI), reducing dedicated scraping staffing by ~80%.",
        "Designed a distributed Pub/Sub pipeline with idempotent MySQL writes and automated retry logic.",
        "Delivered Go REST APIs for a production Android browser, keeping responses under 100ms for 10K+ daily active users.",
        "Shipped internal dashboards and tooling in Laravel Blade and React/Vue for configuration, live status, and auditing.",
      ],
      skillsUsed: [
        "Python",
        "PHP",
        "Go",
        "Laravel",
        "Vue.js",
        "React",
        "MySQL",
        "Google Cloud Pub/Sub",
        "OpenAI API",
        "Selenium",
        "REST APIs",
      ],
    },
    {
      company: "Tala",
      role: "Software Engineering Intern",
      location: "Gurgaon, India",
      duration: "February 2023 – May 2023",
      achievements: [
        "Secured backend REST APIs using Java and Dropwizard with authentication filters, reducing unauthorized access risk and improving API reliability.",
        "Streamlined Razorpay payment processing by refactoring callback handlers and adding retry mechanisms, cutting failed transaction reconciliation by 20%.",
        "Automated scheduled workflows with AWS Lambda and cron triggers; resolved 15+ production issues and wrote system documentation that reduced onboarding time by about 30%.",
      ],
      skillsUsed: ["Java", "Dropwizard", "AWS Lambda", "PostgreSQL"],
    },
  ],
  research: [
    {
      lab: "Northeastern University – D'Amore-McKim School of Business",
      role: "Research Assistant",
      supervisor: "Prof. Anand Nair",
      location: "Boston, MA",
      duration: "February 2026 – Present",
      description: "",
    },
    {
      lab: "Northeastern University – TEA Lab",
      role: "Research Assistant",
      supervisor: "Prof. Maitraye Das",
      location: "Boston, MA",
      duration: "January 2026 – April 2026",
      description: "",
    },
  ] as ResearchEntry[],
  projects: [
    {
      name: "PinkSlip",
      technologies: ["React", "FastAPI", "Python", "Gemini 2.5 Flash (Search Grounding)"],
      descriptionPoints: [
        "Built an AI-powered tool in a 48-hour hackathon that scans an Amazon cart or wishlist, flags items priced higher due to gendered marketing (\"pink tax\"), and surfaces cheaper men's/unisex alternatives using Gemini's search-grounded model.",
        "Led full-stack integration, wiring the recommendation pipeline into a FastAPI backend and building out the React frontend, including charts and accessibility features.",
        "Won \"Most Impactful Solution\" at SheHacks '26 (Northeastern University).",
      ],
      githubLink: "https://github.com/SHEHACK26/shehack26-final-submissions-team-4",
      dataAiHint: "gendered pricing detector",
    },
    {
      name: "Fokus",
      technologies: ["React", "TypeScript", "Vite", "Chrome Extension (Manifest V3)", "Groq API", "Service Worker"],
      descriptionPoints: [
        "Built a Chrome extension with a Manifest V3 service worker persisting browsing data about every 30 seconds, analyzing patterns across 100+ sites for personalized productivity insights.",
        "Implemented Focus Mode blocking 15+ distracting sites, streak tracking (including long-running streaks), and Groq LLaMA 3.1–powered chat grounded in local usage data.",
        "Delivered a multi-surface UI (popup and dashboard) with productivity charts, daily goals, and cross-context state sync via the Chrome Storage API.",
      ],
      githubLink: "https://github.com/siddhi-244/fokus",
      dataAiHint: "productivity tracker",
    },
    {
      name: "Calendar App",
      technologies: ["Java", "Swing", "Design Patterns"],
      descriptionPoints: [
        "Implemented a Java calendar application with GUI and CLI support, featuring a finite state machine–based parser for calendar and event commands.",
        "Integrated parser logic with backend scheduling and Swing UI to support event creation, editing (instance/series), copying, and querying.",
      ],
      githubLink: "https://github.com/siddhi-244/calendar-app",
      dataAiHint: "calendar application",
    },
    {
      name: "EduConnect",
      technologies: ["Next.js", "TypeScript", "Firebase"],
      descriptionPoints: [
        "Launched a tutoring platform on Vercel with Firebase Auth and Firestore, enabling real-time sync and secure role-based access for students and teachers.",
        "Architected a slot-booking system with Firestore transactions for atomic updates and conflict-free reservations, with responsive role-specific UIs.",
      ],
      githubLink: "https://github.com/siddhi-244/EduConnect",
      liveLink: "https://edu-connect-lac.vercel.app/",
      dataAiHint: "tutor scheduling platform",
    },
    {
      name: "ExpenseVue",
      technologies: ["React"],
      descriptionPoints: [
        "Engineered an expense tracker with smooth expense entry and year-based filtering, improving categorization efficiency.",
        "Implemented chart views for monthly expenses to make spending patterns easier to understand.",
      ],
      githubLink: "https://github.com/siddhi-244/ExpenseVue",
      liveLink: "https://siddhi-244.github.io/Expense-Tracker/",
      dataAiHint: "finance dashboard",
    },
    {
      name: "GitTrackr",
      technologies: ["JavaScript", "GitHub API"],
      descriptionPoints: [
        "Created a GitHub profile explorer for discovering users and viewing repository and activity stats.",
        "Designed a straightforward UI for browsing profiles and drilling into contribution insights.",
      ],
      githubLink: "https://github.com/siddhi-244/GitTrackr",
      liveLink: "https://siddhi-244.github.io/FindMe/",
      dataAiHint: "GitHub analytics",
    },
    {
      name: "Embellish",
      technologies: ["HTML", "CSS", "JavaScript"],
      descriptionPoints: [
        "Maintain an open-source library of reusable styled UI components built for Hacktoberfest, now at 38 GitHub stars — the most-starred project in my portfolio.",
        "Focused on contributor experience over any single feature: clear contribution guidelines and small, well-scoped \"good first issue\" components to keep the repo approachable for first-time open-source contributors.",
      ],
      githubLink: "https://github.com/siddhi-244/Embellish",
      dataAiHint: "open source component library",
    },
    {
      name: "Job Alert Bot",
      technologies: ["Python", "GitHub Actions", "Telegram API"],
      descriptionPoints: [
        "Built an automated job-search tool that pulls job postings, scores them against a candidate profile, and pushes match alerts to Telegram.",
        "Runs on a GitHub Actions cron schedule every 2 hours during waking hours, with secrets-based credentials and a manual-trigger option.",
      ],
      dataAiHint: "job search automation",
    },
  ],
  education: [
    {
      institution: "Northeastern University",
      degree:
        "Master of Science (MS), Computer Science — Coursework: Object-Oriented Design, Web Application Development, Algorithms",
      duration: "September 2025 – May 2027",
      gpa: "4.0/4.0",
    },
    {
      institution: "University of Mumbai",
      degree: "Bachelor of Engineering (B.E), Computer Engineering",
      duration: "August 2019 – May 2023",
      gpa: "3.8/4.0",
    },
  ],
  technicalSkillsText:
    "Languages: Java, Python, PHP, Go, Kotlin, JavaScript, TypeScript. Frontend: React.js, Next.js, TypeScript, Tailwind CSS, Zustand, Redux, Vue.js, HTML5, CSS3, responsive design. Backend & APIs: Node.js, Express.js, FastAPI, Pydantic, Laravel, Dropwizard, REST API design. Mobile: Android (Kotlin, Jetpack Compose, Android SDK). Data: PostgreSQL, MySQL, MongoDB, SQLite, Firebase, Supabase. Cloud & infra: Google Cloud Pub/Sub, AWS (Lambda, EC2, SNS), Docker, Elasticsearch. Tools: Git, GitHub, Jira, Vite, Webpack, Postman, Figma, Chrome DevTools. Practices: Agile/Scrum, code review, testing (Jest, React Testing Library), prompt engineering with OpenAI, Groq, and Gemini APIs.",
  skills: [
    {
      title: "Languages",
      skills: [
        { name: "Java" },
        { name: "Python" },
        { name: "PHP" },
        { name: "Go" },
        { name: "Kotlin" },
        { name: "JavaScript" },
        { name: "TypeScript" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "Vue.js" },
        { name: "Tailwind CSS" },
        { name: "Zustand" },
        { name: "Redux" },
        { name: "HTML5" },
        { name: "CSS3" },
      ],
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "FastAPI" },
        { name: "Laravel" },
        { name: "Dropwizard" },
        { name: "REST API Design" },
      ],
    },
    {
      title: "Mobile",
      skills: [{ name: "Android" }, { name: "Jetpack Compose" }, { name: "Kotlin" }],
    },
    {
      title: "Data & Cloud",
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "SQLite" },
        { name: "Firebase" },
        { name: "Supabase" },
        { name: "Google Cloud Pub/Sub" },
        { name: "AWS Lambda" },
        { name: "Docker" },
      ],
    },
    {
      title: "Tools & Practices",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Jira" },
        { name: "Vite" },
        { name: "Postman" },
        { name: "Agile/Scrum" },
        { name: "Jest" },
        { name: "React Testing Library" },
      ],
    },
  ],
  achievements: [
    "Most Impactful Solution winner at SheHacks '26.",
    "Winner, Diversion 2022.",
    "Independently initiated an internal data pipeline early in tenure at Sellergize Web Technology Services, supporting multiple company initiatives and cross-team workflows.",
    "MLH Prep Fellow 2022.",
    "Among top mentors for OpenCode 2022 and Social Summer of Code '22.",
    "Among the top 15 contributors in LetsGrowMore Summer of Code (4000+ participants).",
    "Top Project Admin in Hack Club RAIT Summer of Code '22.",
  ],
};

export type ResumeData = typeof resumeData;

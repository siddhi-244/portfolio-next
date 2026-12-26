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
  /** Optional: left out for roles where naming the supervisor isn't appropriate (e.g. TA). */
  supervisor?: string;
  location: string;
  duration: string;
  description: string;
  labLink?: string;
}

/*
 * Public copy. Clear Lakes Dental and both research roles are under NDA / research
 * confidentiality, so their entries stay generic: no features, no numbers, no internal names.
 * Every other claim here traces to an evidence file in ~/Desktop/profile/evidence.
 */

const skills: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Python' },
      { name: 'Go' },
      { name: 'Java' },
      { name: 'Kotlin' },
      { name: 'PHP' },
      { name: 'C#' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Cloud (AWS)',
    skills: [
      { name: 'Lambda' },
      { name: 'ECS (Fargate)' },
      { name: 'Aurora PostgreSQL' },
      { name: 'API Gateway' },
      { name: 'EventBridge' },
      { name: 'SQS' },
      { name: 'S3' },
      { name: 'SES' },
      { name: 'WAF' },
      { name: 'IAM' },
      { name: 'CloudWatch' },
      { name: 'Secrets Manager' },
      { name: 'SSM Parameter Store' },
      { name: 'Cognito' },
      { name: 'CloudFront' },
      { name: 'AppSync' },
      { name: 'KMS' },
      { name: 'GuardDuty' },
      { name: 'CloudTrail' },
      { name: 'CodeBuild' },
      { name: 'ECR' },
      { name: 'Bedrock' },
      { name: 'Amplify' },
      { name: 'SNS' },
      { name: 'ALB' },
      { name: 'Route 53' },
      { name: 'ACM' },
      { name: 'EventBridge Scheduler' },
      { name: 'AWS Backup' },
      { name: 'IAM Access Analyzer' },
      { name: 'Budgets & Cost Anomaly Detection' },
    ],
  },
  {
    title: 'Infrastructure & DevOps',
    skills: [
      { name: 'Terraform' },
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'CI/CD' },
      { name: 'Google Cloud Pub/Sub' },
      { name: 'Vercel' },
      { name: 'Railway' },
      { name: 'Netlify' },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Hono' },
      { name: 'FastAPI' },
      { name: 'Pydantic' },
      { name: 'Laravel' },
      { name: 'Dropwizard' },
      { name: 'Spring' },
      { name: '.NET' },
      { name: 'REST API Design' },
      { name: 'Job Queues' },
      { name: 'Event-Driven Pipelines' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'Vue.js' },
      { name: 'Nuxt' },
      { name: 'Tailwind CSS' },
      { name: 'Redux' },
      { name: 'Zustand' },
      { name: 'TanStack Query' },
      { name: 'Recharts' },
      { name: 'PWA' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    title: 'Mobile',
    skills: [
      { name: 'React Native' },
      { name: 'Expo' },
      { name: 'Android' },
      { name: 'Kotlin' },
      { name: 'Jetpack Compose' },
      { name: 'Flutter' },
    ],
  },
  {
    title: 'Data',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'SQLite' },
      { name: 'Redis' },
      { name: 'Elasticsearch' },
      { name: 'Supabase' },
      { name: 'Firebase' },
      { name: 'Drizzle ORM' },
    ],
  },
  {
    title: 'AI & LLM',
    skills: [
      { name: 'Claude (Bedrock)' },
      { name: 'OpenAI API' },
      { name: 'Groq' },
      { name: 'Gemini' },
      { name: 'Text-to-SQL' },
      { name: 'Function Calling' },
      { name: 'LLM Output Validation' },
      { name: 'Multi-Provider LLM Routing' },
      { name: 'MCP' },
      { name: 'Claude Code' },
    ],
  },
  {
    title: 'Testing & Tools',
    skills: [
      { name: 'Vitest' },
      { name: 'JUnit' },
      { name: 'React Testing Library' },
      { name: 'Postman' },
      { name: 'Git' },
      { name: 'Jira' },
      { name: 'Vite' },
      { name: 'Figma' },
      { name: 'Agile/Scrum' },
    ],
  },
];

export const resumeData = {
  name: "Siddhi Bhanushali",
  jobTitle: "Software Engineer",
  profilePicture: "https://avatars.githubusercontent.com/u/69195262?v=4",
  profilePictureAiHint: "professional portrait",
  introduction:
    "Software engineer who ships full-stack across web, mobile and cloud: React, Next.js and React Native frontends, TypeScript, Python and Go services, and AWS infrastructure written in Terraform. I care about reliable APIs, thoughtful UX, and AI features that hold up in production.",
  contact: {
    github: "https://github.com/siddhi-244",
    linkedin: "https://www.linkedin.com/in/siddhi-bhanushali/",
    twitter: "https://x.com/siddhidoesdev",
  },
  experience: [
    {
      company: "Clear Lakes Dental",
      role: "Software Engineer Intern",
      location: "Minneapolis–St. Paul, MN",
      duration: "June 2026 – December 2026",
      achievements: [
        "Built and shipped full-stack features end to end across web, mobile and cloud for a multi-location dental group's in-house software, from the database up to the screens patients and staff use.",
        "Worked across TypeScript frontends, serverless APIs on AWS, infrastructure as code in Terraform, and a C#/.NET desktop app.",
        "Fixed production issues directly with clinic staff, including in person at the clinics.",
        "The specifics are under NDA. Happy to walk through the work in an interview.",
      ],
      skillsUsed: [
        "TypeScript",
        "React Native",
        "Expo",
        "Vue.js",
        "Nuxt",
        "Node.js",
        "Hono",
        "PostgreSQL",
        "AWS Lambda",
        "API Gateway",
        "EventBridge",
        "S3",
        "WAF",
        "AWS Bedrock",
        "Terraform",
        "Docker",
        "GitHub Actions",
        "C#/.NET",
      ],
    },
    {
      company: "Sellergize Web Technology Services",
      role: "Software Developer",
      location: "Mumbai, India",
      duration: "June 2023 – July 2025",
      achievements: [
        "Served the Zifup shopping browser's 10K+ daily active users in under 100ms by building its Go REST APIs with goroutines and channels.",
        "Built Zifup, an Android shopping browser with 100K+ downloads on Google Play, in Kotlin and Jetpack Compose on Mozilla Android Components, with tabs, history, downloads, bookmarks and settings.",
        "Lifted checkout coupon redemption 25% by detecting product pages through a schema.org JavaScript-to-native bridge and showing each store's coupon codes right at the coupon field from a local SQLite cache.",
        "Cut manual scraper setup 80% with an internal Laravel and Selenium tool where an LLM reads a store page and fills in scraper templates.",
        "Built a Google Cloud Pub/Sub pipeline for crawled store and coupon data with idempotent writes and automatic retries, so redelivered messages never wrote duplicates.",
        "Replaced three duplicate affiliate-data pipelines with one PHP platform with a shared API and a role-based admin panel.",
      ],
      skillsUsed: [
        "Go",
        "Kotlin",
        "Android",
        "Jetpack Compose",
        "PHP",
        "Laravel",
        "Vue.js",
        "Python",
        "Selenium",
        "OpenAI API",
        "Google Cloud Pub/Sub",
        "MySQL",
        "SQLite",
        "REST APIs",
      ],
    },
    {
      company: "Tala",
      role: "Software Engineering Intern",
      location: "Gurgaon, India",
      duration: "February 2023 – May 2023",
      achievements: [
        "Secured backend REST APIs in Java and Dropwizard by adding authentication filters to protected endpoints.",
        "Refactored Razorpay payment-callback handlers and added retries to reduce failed-payment reconciliation.",
        "Automated scheduled workflows with AWS Lambda and cron triggers, and wrote system documentation for new engineers.",
      ],
      skillsUsed: ["Java", "Dropwizard", "Spring", "AWS Lambda", "Razorpay"],
    },
  ],
  research: [
    {
      lab: "Northeastern University – D'Amore-McKim School of Business",
      role: "Research Assistant",
      supervisor: "Prof. Anand Nair",
      location: "Boston, MA",
      duration: "February 2026 – Present",
      description:
        "Building AI-powered web tools for supply chain research, including a procurement analytics platform and a logistics planning assistant, end to end from backend to frontend. Happy to walk through them in an interview.",
    },
    {
      lab: "Northeastern University – TEA Lab",
      role: "Research Assistant",
      supervisor: "Prof. Maitraye Das",
      location: "Boston, MA",
      duration: "January 2026 – April 2026",
      description:
        "Built the AI-assisted math module of an accessible learning app for children with visual impairments. Happy to share more in an interview.",
    },
    {
      lab: "Northeastern University – Khoury College of Computer Sciences",
      role: "Teaching Assistant",
      location: "Boston, MA",
      duration: "May 2026 – June 2026",
      description: "Course: CS4530 – Fundamentals of Software Engineering.",
    },
  ] as ResearchEntry[],
  projects: [
    {
      name: "Overreach",
      technologies: ["TypeScript", "Node.js", "Next.js", "MCP", "Claude Code Hooks", "Vitest"],
      descriptionPoints: [
        "Built a TypeScript flight recorder that rebuilds from an AI agent's trace what it knew at every step, pinpoints the point of no return, and flags actions taken without evidence, like fabricated arguments, blind retries and instructions injected through tool output.",
        "Turned the same rules into a live guard in front of tool calls (TypeScript SDK, HTTP sidecar with a Python client, MCP proxy) and a Claude Code hook. Across 4,440 tool calls from 31 real sessions, it asked once and blocked nothing.",
        "Rebuilt three publicly reported agent incidents (PocketOS, DataTalks.Club, Replit/SaaStr) as replayable traces. Ships as an npm CLI (@overreach/cli) and a Next.js viewer that analyzes Anthropic, OpenAI, Langfuse, OpenTelemetry and Claude Code traces entirely in the browser.",
      ],
      githubLink: "https://github.com/siddhi-244/overreach",
      liveLink: "https://overreach-tau.vercel.app",
      dataAiHint: "AI agent flight recorder",
    },
    {
      name: "PinkSlip",
      technologies: ["FastAPI", "Python", "BeautifulSoup", "React", "Gemini 2.5 Flash"],
      descriptionPoints: [
        "Won \"Most Impactful Solution\" at SheHacks '26 (Northeastern) with a two-day team build that flags gendered \"pink tax\" pricing in an Amazon cart or wishlist and suggests cheaper men's or unisex swaps.",
        "Built the FastAPI backend and an Amazon scraper that reads product pages, carts and wishlists, falling back from page selectors to JSON-LD to a price regex.",
        "Connected a teammate's Gemini pipeline to the API in a worker thread so slow model calls never blocked the server, and built the React results page with a savings chart and a read-aloud summary.",
      ],
      githubLink: "https://github.com/SHEHACK26/shehack26-final-submissions-team-4",
      dataAiHint: "gendered pricing detector",
    },
    {
      name: "Fokus",
      technologies: ["React", "JavaScript", "Vite", "Chrome Extension (Manifest V3)", "Groq API", "Recharts"],
      descriptionPoints: [
        "Built a Manifest V3 Chrome extension in React that tracks time spent per site from tab, focus and idle events, pausing when the user steps away.",
        "Added LLM site categorization with Groq that labels new domains in one batched prompt and caches the results, driving a daily focus score and streaks.",
        "Shipped a one-click Focus Mode that blocks social and streaming sites through declarativeNetRequest rules, plus a dashboard with an AI coach grounded in the user's own browsing data.",
      ],
      githubLink: "https://github.com/siddhi-244/fokus",
      dataAiHint: "productivity tracker",
    },
    {
      name: "Calendar App",
      technologies: ["Java", "Swing", "JUnit", "Design Patterns"],
      descriptionPoints: [
        "Built the event model for a Java calendar app with GUI and text modes, supporting recurring series with edits to one event, future events or the whole series.",
        "Added multiple calendars with their own time zones, copied events across them with correct time conversion, and exported to CSV and iCal.",
        "Co-built the Swing month view with dialogs for creating, copying and exporting events (pair project).",
      ],
      githubLink: "https://github.com/siddhi-244/calendar-app",
      dataAiHint: "calendar application",
    },
    {
      name: "EduConnect",
      technologies: ["Next.js", "TypeScript", "Firebase"],
      descriptionPoints: [
        "Built and deployed a tutoring scheduler in Next.js and Firebase where teachers publish open time slots and students book sessions.",
        "Prevented double-booking by reserving slots inside Firestore transactions that recheck availability, owner and timing before writing.",
        "Added live schedules with Firestore snapshot listeners, so bookings and cancellations appear for students and teachers without a refresh.",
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
        "Maintain an open-source library of reusable styled UI components built for Hacktoberfest, now at 38 GitHub stars, the most-starred project in my portfolio.",
        "Focused on contributor experience: clear contribution guidelines and small, well-scoped \"good first issue\" components to keep the repo approachable for first-time open-source contributors.",
      ],
      githubLink: "https://github.com/siddhi-244/Embellish",
      dataAiHint: "open source component library",
    },
    {
      name: "Job Alert Bot",
      technologies: ["Python", "BeautifulSoup", "GitHub Actions", "Telegram Bot API"],
      descriptionPoints: [
        "Built a Python bot on a GitHub Actions cron that pulls new LinkedIn postings every 2 hours, filters out roles needing citizenship, clearance or senior experience, and sends ranked matches to Telegram.",
        "Kept alerts duplicate-free across stateless CI runs by storing hashed job keys in a GitHub Gist that expires entries after 7 days.",
      ],
      dataAiHint: "job search automation",
    },
  ],
  education: [
    {
      institution: "Northeastern University",
      degree:
        "Master of Science (MS), Computer Science. Coursework: Object-Oriented Design, Web Application Development, Algorithms",
      duration: "September 2025 – August 2027 (Expected)",
      gpa: "4.0",
    },
    {
      institution: "University of Mumbai",
      degree: "Bachelor of Engineering (B.E), Computer Engineering",
      duration: "August 2019 – May 2023",
      gpa: "3.8",
    },
  ],
  technicalSkillsText: skills
    .map((group) => `${group.title}: ${group.skills.map((s) => s.name).join(', ')}.`)
    .join(' '),
  skills,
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

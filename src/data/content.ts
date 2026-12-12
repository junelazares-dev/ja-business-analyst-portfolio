/**
 * ─────────────────────────────────────────────────────────────
 *  PERSONAL CONTENT — edit everything here in one place.
 *  Replace the placeholder email / social URLs with real ones.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: "Junel Azares",
  firstName: "Junel",
  initials: "JA",
  // Profile photo shown in the hero card — drop the file in the public/ folder.
  // If the file is missing, the initials monogram is shown instead.
  photo: "/main-profile.png",
  title: "Business Analyst",
  label: "BUSINESS ANALYST | COMPUTER SCIENCE STUDENT",
  location: "Philippines",
  status: "Business Analyst Intern · Tidewrk, LLC.",
  heroHeadingA: "Turning Business Needs",
  heroHeadingB: "Into Meaningful",
  heroHeadingAccent: "Solutions.",
  heroDescription:
    "I bridge business objectives and technology through analytical thinking, process improvement, and practical digital solutions.",
  intro:
    "I have an interest in business analysis, problem-solving, and understanding how technology can improve business processes. I enjoy analyzing information, identifying opportunities for improvement, and turning business needs into practical solutions.",
  goal: "I aim to develop my analytical, communication, and critical-thinking skills while bridging the gap between business goals and technical solutions.",
  // TODO: replace with your real email address
  email: "junel.azares@sorsu.edu.ph",
};

export const socials = {
  // TODO: replace with your real profile URLs
  github: "https://github.com/junelazares-dev/",
  linkedin: "https://www.linkedin.com/in/junelazares/",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type NavId = (typeof navItems)[number]["id"];

export const marqueeItems = [
  "Requirements Analysis",
  "Business Process Modeling",
  "SQL & Databases",
  "Data Analysis",
  "System Analysis & Design",
  "Technical Documentation",
  "Problem Solving",
  "Data Visualization",
];

export interface SkillCategory {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "business",
    title: "Business Analysis",
    blurb:
      "Understanding business needs and translating them into clear, buildable requirements.",
    skills: [
      "Requirements Analysis",
      "Business Process Modeling",
      "System Analysis & Design",
      "Technical Documentation",
    ],
  },
  {
    id: "technical",
    title: "Technical Skills",
    blurb:
      "Hands-on tools for structuring data and supporting data-driven decisions.",
    skills: ["SQL & Database Management", "Data Analysis", "Database Design"],
  },
  {
    id: "professional",
    title: "Professional Skills",
    blurb: "The way I work with people, problems, and priorities.",
    skills: [
      "Problem-Solving",
      "Communication",
      "Collaboration",
      "Critical Thinking",
    ],
  },
];

export type ProjectVisual =
  | "students"
  | "inventory"
  | "dashboard"
  | "booking"
  | "ecommerce";

export interface Project {
  id: string;
  title: string;
  short: string;
  tags: string[];
  visual: ProjectVisual;
  span: string;
  problem: string[];
  objectives: string[];
  solution: string[];
  features: string[];
  tools: string[];
  role: string[];
}

export const PLACEHOLDER =
  "Editable placeholder — replace with actual project details.";

export const projects: Project[] = [
  {
    id: "student-management",
    title: "Student Management System",
    short:
      "A system designed to manage student records, enrollment, attendance, and academic information efficiently.",
    tags: [
      "Requirements Analysis",
      "SQL",
      "Database Design",
      "System Analysis",
    ],
    visual: "students",
    span: "md:col-span-3 lg:col-span-4",
    problem: [
      "Managing student records, enrollment, attendance, and academic information efficiently is challenging without a structured system.",
      PLACEHOLDER,
    ],
    objectives: [
      "Organize student records in one reliable place.",
      "Support efficient enrollment and attendance tracking.",
      PLACEHOLDER,
    ],
    solution: [
      "A system designed to manage student records, enrollment, attendance, and academic information efficiently.",
      PLACEHOLDER,
    ],
    features: [
      "Student record management",
      "Enrollment tracking",
      "Attendance management",
      PLACEHOLDER,
    ],
    tools: ["SQL", "Database Design", "System Analysis", PLACEHOLDER],
    role: ["Requirements analysis", "Database design", PLACEHOLDER],
  },
  {
    id: "inventory-management",
    title: "Inventory Management System",
    short:
      "A project focused on improving inventory tracking, monitoring stock levels, and managing product records.",
    tags: [
      "Business Process Modeling",
      "SQL",
      "Data Analysis",
      "Documentation",
    ],
    visual: "inventory",
    span: "md:col-span-3 lg:col-span-2",
    problem: [
      "Keeping accurate track of stock levels and product records requires a structured inventory process.",
      PLACEHOLDER,
    ],
    objectives: [
      "Improve inventory tracking and stock monitoring.",
      "Keep product records organized and up to date.",
      PLACEHOLDER,
    ],
    solution: [
      "A project focused on improving inventory tracking, monitoring stock levels, and managing product records.",
      PLACEHOLDER,
    ],
    features: [
      "Inventory tracking",
      "Stock level monitoring",
      "Product record management",
      PLACEHOLDER,
    ],
    tools: ["SQL", "Business Process Modeling", "Data Analysis", PLACEHOLDER],
    role: ["Business process modeling", "Documentation", PLACEHOLDER],
  },
  {
    id: "sales-dashboard",
    title: "Sales Data Analysis Dashboard",
    short:
      "An interactive dashboard that presents sales performance, revenue trends, and business insights to support decision-making.",
    tags: ["Excel", "Power BI", "Data Visualization", "Data Analysis"],
    visual: "dashboard",
    span: "md:col-span-3 lg:col-span-2",
    problem: [
      "Raw sales data is difficult to interpret quickly when making business decisions.",
      PLACEHOLDER,
    ],
    objectives: [
      "Present sales performance clearly at a glance.",
      "Surface revenue trends and business insights for decision-making.",
      PLACEHOLDER,
    ],
    solution: [
      "An interactive dashboard that presents sales performance, revenue trends, and business insights to support decision-making.",
      PLACEHOLDER,
    ],
    features: [
      "Sales performance views",
      "Revenue trend visualization",
      "Interactive dashboard",
      PLACEHOLDER,
    ],
    tools: ["Excel", "Power BI", "Data Visualization", PLACEHOLDER],
    role: ["Data analysis", "Dashboard design", PLACEHOLDER],
  },
  {
    id: "appointment-booking",
    title: "Appointment Booking System",
    short:
      "A proposed system that simplifies appointment scheduling, customer records, and booking management.",
    tags: [
      "Requirements Gathering",
      "Use Case Diagrams",
      "UML",
      "System Design",
    ],
    visual: "booking",
    span: "md:col-span-3 lg:col-span-2",
    problem: [
      "Scheduling appointments and managing customer bookings manually is error-prone and time-consuming.",
      PLACEHOLDER,
    ],
    objectives: [
      "Simplify appointment scheduling.",
      "Centralize customer records and booking management.",
      PLACEHOLDER,
    ],
    solution: [
      "A proposed system that simplifies appointment scheduling, customer records, and booking management.",
      PLACEHOLDER,
    ],
    features: [
      "Appointment scheduling",
      "Customer records",
      "Booking management",
      PLACEHOLDER,
    ],
    tools: [
      "Requirements Gathering",
      "Use Case Diagrams",
      "UML",
      "System Design",
    ],
    role: [
      "Requirements gathering",
      "Use case modeling with UML",
      "System design",
      PLACEHOLDER,
    ],
  },
  {
    id: "ecommerce-orders",
    title: "E-Commerce Order Management System",
    short:
      "A system concept for managing customer orders, tracking transactions, and monitoring order fulfillment.",
    tags: [
      "Process Analysis",
      "Database Management",
      "SDLC",
      "System Documentation",
    ],
    visual: "ecommerce",
    span: "md:col-span-6 lg:col-span-2",
    problem: [
      "Customer orders, transactions, and fulfillment need a systematic way to be tracked end to end.",
      PLACEHOLDER,
    ],
    objectives: [
      "Manage customer orders in a structured flow.",
      "Track transactions and monitor order fulfillment.",
      PLACEHOLDER,
    ],
    solution: [
      "A system concept for managing customer orders, tracking transactions, and monitoring order fulfillment.",
      PLACEHOLDER,
    ],
    features: [
      "Order management",
      "Transaction tracking",
      "Fulfillment monitoring",
      PLACEHOLDER,
    ],
    tools: ["Process Analysis", "Database Management", "SDLC", PLACEHOLDER],
    role: ["Process analysis", "System documentation", PLACEHOLDER],
  },
];

export const experience = {
  role: "Business Analyst Intern",
  company: "Tidewrk, LLC.",
  type: "Internship",
  // TODO: add dates when available, e.g. 'Jun 2026 — Present'
  dates: "Dates to be added",
  points: [
    "Requirements analysis and business process documentation.",
    "Supporting communication between business stakeholders and technical teams.",
    PLACEHOLDER,
  ],
};

export const education = {
  school: "Sorsogon State University",
  degree: "Bachelor of Science in Computer Science",
  level: "4th Year Student",
  points: [
    "Focused on systems, databases, and how technology supports real business processes.",
    PLACEHOLDER,
  ],
};

export const services = [
  {
    icon: "ClipboardList",
    title: "Business Requirements Analysis",
    text: "Gathering, clarifying, and documenting requirements so stakeholders and builders share one clear picture.",
  },
  {
    icon: "Workflow",
    title: "Process Modeling & Documentation",
    text: "Mapping current-state workflows and documenting improvements in a way teams can act on.",
  },
  {
    icon: "Database",
    title: "Database Design & SQL",
    text: "Designing databases and writing SQL to organize, query, and maintain business data reliably.",
  },
  {
    icon: "BarChart3",
    title: "Data Analysis & Reporting",
    text: "Turning raw data into readable reports and dashboards that support sound decisions.",
  },
  {
    icon: "Network",
    title: "System Analysis & Design",
    text: "Analyzing systems end to end and designing practical solutions aligned with business goals.",
  },
  {
    icon: "PenTool",
    title: "UI/UX Wireframing & Prototyping",
    text: "Low-fidelity wireframes and prototypes that make proposed solutions tangible early.",
  },
] as const;

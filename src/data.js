import {SiReact, SiTailwindcss, SiLaravel, SiPhp, SiMysql, SiJavascript, SiVite, SiNginx, SiGit, SiLinux, SiGithub} from "react-icons/si";

export const profile = {
  name: "Muiz",
  role: "Web & Software Developer",
  tagline: "I build fast, reliable web applications — from database to pixel.",
  location: "Malaysia",
  email: "mmuizzuddin123@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Muiz-prog-sem" },
  ],
};

export const education = [
  { school: "Universiti Teknologi Mara (UiTM)", degree: "Bachelor of Computer Science (Hons.) Netcentric Computing", period: "2023 — 2025", note: "CGPA: 3.52" },
  { school: "Universiti Teknologi Mara (UiTM)", degree: "Diploma in Computer Science", period: "2019 — 2022", note: "CGPA: 3.26" },
];

export const skills = [
  { group: "Frontend", items: ["TypeScript", "React", "Tailwind CSS", "Bootstrap", "JavaScript (ES6+)", "HTML & CSS", "Responsive Design"] },
  { group: "Backend", items: ["PHP", "Laravel", "REST APIs", "MySQL", "PostgreSQL", "Authentication & Authorization", "Queues & Background Jobs"] },
  { group: "Deployment & Tooling", items: ["Git & GitHub", "Nginx", "Linux", "Google Cloud Console", "Server Deployment"] },
];

export const stack = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", icon: SiMysql, color: "#4B9CD3" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "Nginx", icon: SiNginx, color: "#009639" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
  { name: "GitHub", icon: SiGithub, color: "#2b3137"}
];

export const experience = [
  {
    position: "IT Programmer",
    company: "Bubble Gum X Sdn. Bhd.",
    period: "Sept 2025 — Current",
    details: [
      "Develop, maintain and enhance web-based ERP applications across three business brands using PHP, JavaScript, Bootstrap and MySQL, supporting daily business operations and workflows.",
      "Refactor legacy code, improve application logic and user interactions and optimize SQL queries, achieving approximately 30% reduction in page load time.",
      "Implement ERP modules for a new business brand, covering product management, sales tracking, receipt generation, delivery orders (DO), logistics, warehouse management and outlet operations across 20+ outlets in East Malaysia.",
      "Develop and enhance business functionalities involving customer management, booking records, credit management, treatment history, sales transactions and inventory management, improving record accuracy and booking turnaround.",
      "Troubleshoot application defects, investigate database discrepancies and resolve system, network and workplace IT equipment issues to ensure business continuity with minimal downtime.",
      "Coordinate with third-party vendors for IT equipment and services, including laptop rentals, printer maintenance and access control systems while managing IT assets and maintaining equipment records.",
      "Perform system requirements among staffs, provide technical support and train staffs regarding new features or enhancement of the system."
    ],
  },
  {
    position: "Freelance Software Developer",
    company: "Perbadanan Muzium Melaka (PERZIM)",
    period: "Jun 2025 — Current",
    details: [
      "Develop and maintain three internal web-based management systems (DDMS, PCIP and ADMS) using Laravel and JavaScript to digitize organizational workflows and centralize information management.",
      "Develop workflow automation features for document management, staff task assignment, issue reporting and status tracking, improving organizational workflow efficiency by approximately 80%.",
      "Develop medical claim management functionalities, including claim balance tracking, panel clinic coordination, automated receipt generation and administrative reporting.",
      "Integrate Google Calendar API and Gmail API to automate staff transportation requests, driver scheduling and employee payslip retrieval.",
      "Manage Google Cloud Console and third-party API integrations while maintaining application functionality, database operations and system reliability.",
      "Use Git for version control and deploy the systems to a Linux (Ubuntu) production server running Nginx, managing releases, database operations and day-to-day reliability.",
    ],
  },
];

export const projects = [
  {
    slug: "pcip",
    title: "Perzim-Clinic Integration Platform",
    year: "2026",
    role: "Full-stack Developer",
    summary: "Developed a panel clinic management module and automated administrative receipt generation to streamline internal processes.",
    description: "Designed and developed a centralized platform to simplify panel clinic administration and digitize internal processes. Implemented clinic information management and automated receipt generation workflows to minimize manual tasks, improve data accessibility and enhance administrative efficiency.",
    tags: ["Laravel", "Tailwind", "Vite", "Javascript", "JQuery", "MySQL"],
    highlights: ["Used across 20 clinic panels in Melaka", "Improve clinic coordination within staff medical claim", "Fully responsive across devices"],
    gradient: "from-emerald-500 to-fuchsia-500",
    images: [
      "/projects/pcip/pcip3.jpg",
    ],
    features: [
      {
        title: "Simple Medical Bill Breakdown",
        description: "Allows clinics to keep tracks of medical claims made on their premises.",
        image: "/projects/pcip/pcip3.jpg"
      },
      {
        title: "Bill Creation",
        description: "Allows clinics to generate, manage and track PERZIM's staff bills, providing an organized overview of billing records and their statuses.",
        image: "/projects/pcip/pcip4.jpg"
      }
    ]
  },
  {
    slug: "ddms",
    title: "Digital Document Management System",
    year: "2025",
    role: "Full-stack Developer",
    summary: "Digitized organizational workflows and centralized information management to improve operational efficiency.",
    description: "Developed a centralized Digital Document Management System (DDMS) to digitize organizational correspondence and streamline internal administrative workflows. The platform enables staff to manage incoming and outgoing documents, assign tasks, track correspondence, organize records and receive notifications on assigned tasks and document updates. Integrated Google services, including Gmail and Google Calendar APIs, to automate document retrieval and scheduling processes, reducing manual administrative work and improving information accessibility.",
    tags: ["Laravel", "Tailwind", "Vite", "Javascript", "JQuery", "MySQL", "Queues & Jobs", "Google APIs", "Notifications"],
    highlights: ["Built menu-based access control", "Cut report generation time significantly", "Designed a responsive admin dashboard"],
    gradient: "from-indigo-500 to-fuchsia-500",
    images: [
      "/projects/ddms/ddms2.jpg"
    ],
    features: [
      {
        title: "Correspondence Management",
        description: "Allows staff to store, organize, manage and retrieve incoming and outgoing correspondence in a centralized platform.",
        image: "/projects/ddms/ddms3.jpg"
      },
      {
        title: "Task Assignment & Tracking",
        description: "Enables staff to assign correspondence-related tasks, monitor task progress and review assignment history for better accountability and workflow management.",
        image: "/projects/ddms/ddms4.jpg"
      },
      {
        title: "Driver Request Scheduling",
        description: "Integrates Google Calendar API to manage staff driver requests and automatically synchronize approved requests with the driver scheduling calendar, improving scheduling coordination and visibility.",
        image: "/projects/ddms/ddms5.jpg"
      },
      {
        title: "Staff Claim Management",
        description: "Provides a centralized platform for staff to submit and manage claims, allowing administrators to review claim records and monitor their processing status.",
        image: "/projects/ddms/ddms6.jpg"
      },
      {
        title: "Issue Reporting",
        description: "Allows staff to report operational and technical issues, while administrators can manage reported issues, track their status and monitor resolution progress.",
        image: "/projects/ddms/ddms7.jpg"
      },
      {
        title: "Automated Notification System",
        description: "Implements Laravel queue-based notifications to deliver in-app and email alerts asynchronously, keeping staff informed about task assignments, document updates and important system activities without delaying the main application workflow.",
        image: "/projects/ddms/ddms8.jpg"
      }
    ]
  },
  {
    slug: "adms",
    title: "Artifact Digital Management System",
    year: "2025",
    role: "Full-stack Developer",
    summary: "Modernized traditional artifact management workflows by replacing manual Word and spreadsheet-based records with a centralized digital platform.",
    description: "Developed a centralized Artifact Management System (ADMS) to replace fragmented Word document and spreadsheet-based record-keeping with a structured digital platform. The system enables users to register, classify, manage and retrieve artifact records, with each artifact assigned a unique registration number for consistent identification and tracking. Implemented an artifact overview dashboard to provide visibility into registered collections and streamline record management, improving data organization, accessibility and administrative efficiency.",
    tags: ["PHP", "Laravel", "Tailwind", "Vite", "Javascript", "JQuery", "MySQL", "RBAC"],
    highlights: ["Import Excel", "Queued background jobs", "Complex Data Structure"],
    gradient: "from-amber-500 to-fuchsia-500",
    images: [
      "/projects/adms/adms1.jpg"
    ],
    features: [
      {
        title: "Artifact Overview Dashboard",
        description: "Provides a centralized dashboard displaying key statistics and an overview of artifacts registered in the system, allowing users to monitor and access artifact records efficiently.",
        image: "/projects/adms/adms2.jpg"
      },
      {
        title: "Artifact Registration & Management",
        description: "Enables users to register, organize and manage artifact records through a structured classification system, with each artifact assigned a unique registration number for identification, tracking and retrieval.",
        image: "/projects/adms/adms3.jpg"
      },
    ]
  },
];

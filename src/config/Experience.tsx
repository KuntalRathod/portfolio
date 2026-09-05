import { Icon } from "@iconify/react";

export interface Technology {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website?: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  isCurrent: boolean;
  isBlur?: boolean;
  tag?: string;
}

export const experiences: Experience[] = [
  {
    isCurrent: true,
    isBlur: false,
    company: "ThinkerSky Technologies Pvt. Ltd.",
    position: "Full-Stack Developer",
    location: "Rajkot, Gujarat (Onsite)",
    image: "/assets/thinkersky.jpeg",
    description: [
      "Worked on an enterprise business software platform, building features for financial workflows, operational processes, reporting, and document management.",
      "Built multi-currency financial workflows handling forward contracts, MTM calculations, daily accruals, and settlement processes, with transactional integrity and audit logging.",
      "Developed accounting and financial reporting features including journal entries, transaction reports, multi-level financial records, Balance Sheet, and Profit & Loss statements using MySQL and Sequelize.",
      "Built workflow-driven systems for quality analysis and operational tracking, including parameter-based data capture, approval flows, automated calculations, and real-time status visibility.",
      "Developed financial record management features with relationship management, automated PDF generation, commission tracking, reconciliation workflows, and Excel/PDF reporting.",
      "Designed and developed REST APIs and database-driven features using Node.js, Express.js, MySQL, and Sequelize, focusing on validation, transactional consistency, and performance.",
      "Improved application performance and user experience through background pagination, asynchronous data loading, and status-based filtering.",
      "Integrated AWS S3 for secure file uploads and document storage using pre-signed URLs, and built CSV bulk import workflows with multi-level validation and sequential processing to prevent duplicate or inconsistent records.",
    ],
    startDate: "February 2025",
    endDate: "Present",
    technologies: [
      { name: "React", href: "https://react.dev/", icon: <Icon icon="logos:react" className="size-5" /> },
      { name: "Node.js", href: "https://nodejs.org/", icon: <Icon icon="logos:nodejs-icon" className="size-5" /> },
      { name: "Express.js", href: "https://expressjs.com/", icon: <Icon icon="logos:express" className="size-5" /> },
      { name: "MongoDB", href: "https://www.mongodb.com/", icon: <Icon icon="logos:mongodb-icon" className="size-5" /> },
      { name: "MySQL", href: "https://www.mysql.com/", icon: <Icon icon="logos:mysql-icon" className="size-5" /> },
      { name: "AWS", href: "https://aws.amazon.com/", icon: <Icon icon="logos:aws" className="size-5" /> },
    ],
    website: "https://thinkerskytech.com",
  },
];

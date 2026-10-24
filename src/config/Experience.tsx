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

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
}

/** kept separate from work history — same "field notes" drawer, lighter ink */
export const education: EducationEntry[] = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "Darshan University",
    location: "Rajkot, Gujarat",
    startYear: "2021",
    endYear: "2025",
  },
];

export const experiences: Experience[] = [
  {
    isCurrent: true,
    isBlur: false,
    company: "ThinkerSky Technologies Pvt. Ltd.",
    position: "Full-Stack Developer",
    location: "Rajkot, Gujarat (Onsite)",
    image: "/assets/thinkersky.jpeg",
    description: [
      "Translated Figma designs into responsive React.js interfaces using Ant Design and SCSS/SASS, focusing on UI/UX consistency, usability, and seamless experiences across different screen sizes.",
      "Developed reusable React components and interactive interfaces for enterprise financial and operational workflows, integrating REST APIs to deliver dynamic, data-driven functionality.",
      "Improved application performance and user experience through background pagination, asynchronous data loading, and status-based filtering, ensuring efficient data handling and smoother interactions.",
      "Built multi-currency financial workflows handling forward contracts, MTM calculations, daily accruals, and settlement processes, with transactional integrity and audit logging.",
      "Developed accounting and financial reporting features including journal entries, transaction reports, multi-level financial records, Balance Sheet, and Profit & Loss statements using MySQL and Sequelize.",
      "Built workflow-driven systems for quality analysis and operational tracking, including parameter-based data capture, approval flows, automated calculations, and real-time status visibility.",
      "Developed financial record management features with automated PDF generation, commission tracking, reconciliation workflows, and Excel/PDF reporting, while building REST APIs using Node.js, Express, MySQL, and Sequelize.",
      "Integrated AWS S3 for secure file uploads using pre-signed URLs and developed CSV bulk import workflows with multi-level validation and sequential processing to prevent duplicate or inconsistent records.",
    ],
    startDate: "February 2025",
    endDate: "Present",
    technologies: [
      { name: "React.js", href: "https://react.dev/", icon: <Icon icon="logos:react" className="size-5" /> },
      { name: "Node.js", href: "https://nodejs.org/", icon: <Icon icon="logos:nodejs-icon" className="size-5" /> },
      { name: "Express.js", href: "https://expressjs.com/", icon: <Icon icon="logos:express" className="size-5" /> },
      { name: "MongoDB", href: "https://www.mongodb.com/", icon: <Icon icon="logos:mongodb-icon" className="size-5" /> },
      { name: "MySQL", href: "https://www.mysql.com/", icon: <Icon icon="logos:mysql-icon" className="size-5" /> },
      { name: "AWS", href: "https://aws.amazon.com/", icon: <Icon icon="logos:aws" className="size-5" /> },
    ],
    website: "https://thinkerskytech.com",
  },
];

/**
 * Total professional experience, computed from the earliest job's start
 * date to now — so the number on the site never goes stale as time passes.
 *
 * Formatted the way Indian tech resumes / LinkedIn tenure badges do it:
 * "years.months" (e.g. "1.8" = 1 year 8 months), not a true decimal
 * fraction of a year. Any partial month is rounded up, matching LinkedIn's
 * own tenure display convention.
 */
export function getYearsOfExperience(): string {
  const earliestStart = experiences.reduce((earliest, exp) => {
    const start = new Date(exp.startDate);
    return start < earliest ? start : earliest;
  }, new Date(experiences[0].startDate));

  const now = new Date();

  let totalMonths =
    (now.getFullYear() - earliestStart.getFullYear()) * 12 +
    (now.getMonth() - earliestStart.getMonth());

  if (now.getDate() < earliestStart.getDate()) {
    totalMonths -= 1;
  }

  // round any remaining partial month up, same as LinkedIn's tenure display
  const monthsAnniversary = new Date(earliestStart);
  monthsAnniversary.setMonth(monthsAnniversary.getMonth() + totalMonths);
  if (now.getTime() > monthsAnniversary.getTime()) {
    totalMonths += 1;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return `${years}.${months}`;
}

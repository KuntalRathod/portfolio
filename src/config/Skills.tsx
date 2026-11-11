import { ReactNode } from "react";
import { Icon } from "@/components/common/Icon";

export type SkillCategory =
    | "Languages"
    | "Frontend"
    | "Backend"
    | "Data"
    | "Tools";

export type SkillItem = {
    name: string;
    icon: ReactNode;
    category: SkillCategory;
};

/** shelf order for the toolbox */
export const skillCategories: SkillCategory[] = [
    "Languages",
    "Frontend",
    "Backend",
    "Data",
    "Tools",
];

export const skillsConfig: SkillItem[] = [
    { name: "JavaScript", category: "Languages", icon: <Icon icon="logos:javascript" className="size-5" /> },
    { name: "TypeScript", category: "Languages", icon: <Icon icon="logos:typescript-icon" className="size-5" /> },
    { name: "Python", category: "Languages", icon: <Icon icon="logos:python" className="size-5" /> },
    { name: "HTML", category: "Frontend", icon: <Icon icon="logos:html-5" className="size-5" /> },
    { name: "CSS", category: "Frontend", icon: <Icon icon="logos:css-3" className="size-5" /> },
    { name: "React.js", category: "Frontend", icon: <Icon icon="logos:react" className="size-5" /> },
    { name: "Next.js", category: "Frontend", icon: <Icon icon="logos:nextjs-icon" className="size-5" /> },
    { name: "Tailwind CSS", category: "Frontend", icon: <Icon icon="logos:tailwindcss-icon" className="size-5" /> },
    { name: "shadcn/ui", category: "Frontend", icon: <Icon icon="simple-icons:shadcnui" className="size-5" /> },
    { name: "Node.js", category: "Backend", icon: <Icon icon="logos:nodejs-icon" className="size-5" /> },
    { name: "Express.js", category: "Backend", icon: <Icon icon="logos:express" className="size-5" /> },
    { name: "Prisma", category: "Backend", icon: <Icon icon="logos:prisma" className="size-5" /> },
    { name: "Drizzle", category: "Backend", icon: <Icon icon="simple-icons:drizzle" className="size-5" /> },
    { name: "Sequelize", category: "Backend", icon: <Icon icon="simple-icons:sequelize" className="size-5" /> },
    { name: "PostgreSQL", category: "Data", icon: <Icon icon="logos:postgresql" className="size-5" /> },
    { name: "MongoDB", category: "Data", icon: <Icon icon="logos:mongodb-icon" className="size-5" /> },
    { name: "MySQL", category: "Data", icon: <Icon icon="logos:mysql-icon" className="size-5" /> },
    { name: "Redis", category: "Data", icon: <Icon icon="logos:redis" className="size-5" /> },
    { name: "Supabase", category: "Data", icon: <Icon icon="logos:supabase-icon" className="size-5" /> },
    { name: "Git", category: "Tools", icon: <Icon icon="logos:git-icon" className="size-5" /> },
    { name: "Postman", category: "Tools", icon: <Icon icon="logos:postman-icon" className="size-5" /> },
    { name: "Docker", category: "Tools", icon: <Icon icon="logos:docker-icon" className="size-5" /> },
    { name: "AWS", category: "Tools", icon: <Icon icon="logos:aws" className="size-5" /> },
    { name: "Vercel", category: "Tools", icon: <Icon icon="logos:vercel-icon" className="size-5" /> },
]

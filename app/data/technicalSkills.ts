import {
  ChartColumn,
  Code,
  Database,
  Server,
  Workflow,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type TechnicalSkill = {
  title: string;
};

export type TechnicalSkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: TechnicalSkill[];
};

export const technicalSkillGroups: TechnicalSkillGroup[] = [
  {
    title: "Full Stack Development",
    icon: Code,
    skills: [
      { title: "JavaScript" },
      { title: "TypeScript" },
      { title: "React.js" },
      { title: "Next.js" },
      { title: "HTML5" },
      { title: "CSS3" },
      { title: "Tailwind CSS" },
      { title: "Bootstrap" },
    ],
  },
  {
    title: "Backend Development & API",
    icon: Server,
    skills: [
      { title: "PHP" },
      { title: "Laravel" },
      { title: "REST API" },
      { title: "SQLAlchemy" },
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      { title: "MySQL" },
      { title: "PostgreSQL" },
      { title: "SQL" },
    ],
  },
  {
    title: "AI Engineering & LLM Integration",
    icon: Workflow,
    skills: [
      { title: "Python" },
      { title: "FastAPI" },
      { title: "Groq API" },
      { title: "LLM Integration" },
      { title: "Prompt Engineering" },
      { title: "AI Agent" },
    ],
  },
  {
    title: "Data Processing & Analysis",
    icon: ChartColumn,
    skills: [
      { title: "Pandas" },
      { title: "IBM SPSS" },
      { title: "Microsoft Excel" },
    ],
  },
  {
    title: "Development Tools & Environment",
    icon: Wrench,
    skills: [
      { title: "Git" },
      { title: "GitHub" },
      { title: "Visual Studio Code" },
      { title: "Postman" },
      { title: "Figma" },
      { title: "Node.js" },
      { title: "npm" },
      { title: "Vercel" },
      { title: "Laragon" },
      { title: "Netlify" },
      { title: "EthioDeploy" },
    ],
  },
];

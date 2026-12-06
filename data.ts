//Interfaz del proyecto
export interface Project{
  id: string;
  title: string;
  description: string;
  techStack: string[];
  repoUrl: string;
  liveUrl: string | null;
  isFeatured: boolean;
}

//Interfaz para una hablidad
export interface Skill {
  name: string;
  level: "basic" | "intermediate" | "advanced";
  icon: string;
}

//Añade nuevo proyecto
export const projects: Project[] = [{
  id: "portfolio",
  title: "Portafolio",
  description: "Proyecto con Next.js TipeScript y Tailwind css. Desplegado en vercel",
  techStack: ["Next.js", "TipeScript", "Tailwind", "Versel"],
  repoUrl: "https://github.com/Cars0611/portfolio",
  liveUrl: "https://portfolio-ten-khaki-50qsgcduzh.vercel.app/",
  isFeatured: true,
},];

// Array de objetos tipado con la interfaz Skill.
export const skills: Skill[] = [
  { name: "JavaScript / TypeScript", level: "intermediate", icon: "🟨" },
  { name: "React / Next.js",         level: "basic",        icon: "⚛️" },
  { name: "Node.js / Express",       level: "basic",        icon: "🟩" },
  { name: "Python / FastAPI",        level: "intermediate", icon: "🐍" },
  { name: "C / C++",                 level: "intermediate", icon: "🔧" },
  { name: "PostgreSQL",              level: "basic",        icon: "🐘" },
  { name: "Git / GitHub",            level: "intermediate", icon: "🌳" },
];

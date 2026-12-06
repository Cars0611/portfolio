//Importa los datos y tipos desde data.ts
import { projects, skills, type Project, type Skill } from "@/data";

interface Link{
  label: string; 
  href : string;
}

const socialLinks: Link[] = [
  {label : "GitHub", href : "https://github.com/Cars0611/portfolio"},
  {label : "Email", href : "mailto.ramirez.s.carlos.a@gmail.com"},
];

export default function Home(){

  return (
    <main className="min-h-screen flex flex-col items-center gap-12 p-8 pt-16 max-w-4xl mx-auto">
     {/* | SECCIÓN PERSONAL | */}
      <section className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl font-bold">Carlos Ramírez</h1>
        <p className="max-w-xl text-gray-600">
          Desarrollador Fullstack en formación. Construyendo proyectos reales
          con Next.js, TypeScript, Node.js y PostgreSQL.
        </p>
        <nav className="flex gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </section>

      {/* | SECCIÓN PROYECTOS | */}
      <section className="w-full flex flex-col gap-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Proyectos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {projects.map((project: Project) => (
            <article
              key={project.id} 
              className="border rounded-lg p-4 flex flex-col gap-2"
            >
              <h3 className="text-lg font-bold">{project.title}</h3>
              <p className="text-sm text-gray-600">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-2 text-sm">
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  Código
                </a>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* | SECCIÓN HABILIDADES | */}
      <section className="w-full flex flex-col gap-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Habilidades</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {skills.map((skill: Skill) => (
            <li
              key={skill.name}
              className="flex items-center gap-2 border rounded p-2"
            >
              <span className="text-xl">{skill.icon}</span>
              <div>
                <p className="text-sm font-medium">{skill.name}</p>
                <p className="text-xs text-gray-500 capitalize">{skill.level}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
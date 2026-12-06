interface Link{
  label: string; 
  href : string;
}

const link: Link[] = [
  {label : "GitHub", href : "https://github.com/Cars0611/portfolio"},
  {label : "Email", href : "mailto.ramirez.s.carlos.a@gmail.com"},
];

export default function Home(){

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">

      <h1 className="ext-4xl font-bold">Carlos Ramírez</h1>
      <p className="max-v-xl text-center text-gray-600">Desarrollador Fullstack en formación. Construyendo proyectos reales con
        Next.js, TypeScript, Node.js y PostgreSQL.
        
        La fortaleza del creador.</p>

        <nav className="flex gap-4">
          {link.map((link) => (
            <a 
              key = {link.href}
              href = {link.href}
              target = "_blank"
              rel = "noopener nooreferer"
              className = "underline hover:text-blue-600">
                {link.label}
              </a>
             )) }
        </nav>

    </main>
  );
}
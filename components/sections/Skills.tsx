"use client";

const groups = [
  {
    title: "Frontend",
    color: "bg-blue-500",
    skills: [
      { name: "HTML/CSS", value: 95 },
      { name: "JavaScript", value: 90 },
      { name: "React", value: 90 },
      { name: "Next.js", value: 85 },
      { name: "Tailwind", value: 90 },
    ],
  },
  {
    title: "Backend",
    color: "bg-emerald-500",
    skills: [
      { name: "Node.js", value: 85 },
      { name: "Express", value: 80 },
      { name: "APIs REST", value: 90 },
      { name: "JWT", value: 83 },
    ],
  },
  {
    title: "Database",
    color: "bg-violet-500",
    skills: [
      { name: "MongoDB", value: 88 },
      { name: "PostgreSQL", value: 82 },
    ],
  },
  {
    title: "DevOps & Tools",
    color: "bg-orange-500",
    skills: [
      { name: "Git & GitHub", value: 92 },
      { name: "Docker", value: 70 },
      { name: "Vercel", value: 90 },
    ],
  },
  {
    title: "AI/ML",
    color: "bg-purple-500",
    skills: [
      { name: "Machine Learning", value: 75 },
      { name: "Data Analysis", value: 78 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="competences" className="mx-auto mt-20 w-full max-w-6xl px-6 text-white">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Compétences</p>
        <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">Skills & Technologies</h2>
        <p className="mx-auto mt-2 max-w-2xl text-slate-300">Voici les technologies et outils que j&apos;utilise pour donner vie aux idées.</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-lg backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-800">
                <div className={`h-2 w-2 rounded-full ${group.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            </div>
            <div className="space-y-3">
              {group.skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{skill.name}</span>
                    <span>{skill.value}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-slate-700">
                    <div className={`h-full rounded-full ${group.color}`} style={{ width: `${skill.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

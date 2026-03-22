export default function Experience() {
  const educationItems = [
    {
      id: 1,
      title: "Bachelor of Technology in Computer Science & Engineering",
      institution: "GLS University",
      location: "Ahmedabad, India",
      period: "2023 - 2026",
      details:
        "Pursuing B.Tech with a focus on software engineering, full-stack development, artificial intelligence, and real-time systems. Continuously building industry-ready projects.",
      achievements: [
        "Développé iPharm - plateforme IA de pharmacie",
        "Certifications en Java, Python, IA",
      ],
      technologies: ["JavaScript", "Python", "Java", "Node.js", "React", "MongoDB", "Machine Learning"],
    },
    {
      id: 2,
      title: "Diploma in Computer Engineering",
      institution: "Gujarat Technological University",
      location: "Gujarat, India",
      period: "2020 - 2023",
      details:
        "Completed the diploma with strong fundamentals in programming, databases, networking, and desktop application development.",
      achievements: ["Graduated with honors", "Projects in C++, Java, and Database systems"],
      technologies: ["C++", "Java", "SQL", "Linux", "Data Structures"],
    },
  ];

  const experienceItems = [
    {
      id: 1,
      title: "Software Engineering Intern",
      institution: "NextTech Solutions",
      location: "Remote",
      period: "2024 - Présent",
      details:
        "Contribué à des applications web performantes, optimisé des APIs et mis en œuvre des tests unitaires pour améliorer la fiabilité.",
      achievements: ["Réduit le temps de réponse API de 30%", "Implémentation CI/CD pour pipelines"],
      technologies: ["Next.js", "Node.js", "TypeScript", "Docker", "PostgreSQL"],
    },
  ];

  const renderCard = (item) => (
    <article key={item.id} className="rounded-2xl border border-white/10 bg-slate-800/80 p-4 shadow-lg sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{item.title}</h3>
          <p className="mt-1 text-sm text-cyan-300">{item.institution} • {item.location}</p>
        </div>
        <div className="rounded-full border border-slate-500/40 bg-slate-700/80 px-3 py-1 text-xs font-semibold text-slate-200">
          {item.period}
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.details}</p>
      <div className="mt-3 text-sm text-slate-200">
        <span className="font-semibold text-white">Points clés :</span>
        <ul className="mt-1 list-disc pl-5 text-slate-300">
          {item.achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {item.technologies.map((tech) => (
          <span key={tech} className="rounded-full border border-slate-500/40 bg-slate-700 px-2 py-1 text-xs text-slate-200">
            {tech}
          </span>
        ))}
      </div>
    </article>
  );

  return (
    <section id="experience" className="mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Experience & Education</p>
          <div className="mt-2 flex items-center justify-center gap-3">
            <span className="h-px w-24 bg-cyan-400/70" />
            <h2 className="text-3xl font-bold text-white md:text-4xl">Mon parcours</h2>
            <span className="h-px w-24 bg-cyan-400/70" />
          </div>
          <p className="mx-auto mt-2 max-w-2xl text-slate-300">
            Mes expériences professionnelles en entreprise et mon parcours éducatif.
          </p>
        </div>

        <div className="mt-10 relative">
          <div className="hidden lg:block">
            <div className="absolute left-1/2 top-2 h-[calc(100%-1.5rem)] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-cyan-300 to-purple-400" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <section className="space-y-4 rounded-2xl border border-cyan-300/10 bg-slate-800/70 p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-purple-400" />
                <h3 className="text-xl font-semibold text-white">Expérience</h3>
              </div>
              <div className="space-y-4">
                {experienceItems.map((item) => renderCard(item))}
              </div>
            </section>

            <section className="space-y-4 rounded-2xl border border-cyan-300/10 bg-slate-800/70 p-4">
              <div className="mb-2 flex items-center gap-2 justify-end">
                <h3 className="text-xl font-semibold text-white">Éducation</h3>
                <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </div>
              <div className="space-y-4">
                {educationItems.map((item) => renderCard(item))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

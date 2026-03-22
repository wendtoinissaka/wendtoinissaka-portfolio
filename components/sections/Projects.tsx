"use client";

import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "HireSight – Interview Prep & ATS Analyzer",
    description: "Plateforme d'entraînement aux entretiens avec tests et analyse ATS de CV.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    details:
      "HireSight est un outil d'entraînement aux entretiens avec tests, analyse ATS de CV, et recommandations de compétences.",
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
  {
    id: 2,
    title: "TalentPilot – AI-Powered HR Automation",
    description: "Automatisation des flux de recrutement et tri des candidatures.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    tags: ["Next.js", "API", "Python", "ML"],
    details:
      "TalentPilot automatise le screening, l'analyse des CV et le tri intelligent des talents.",
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
  {
    id: 3,
    title: "Leaf AI – Potato Leaf Disease Detection",
    description: "Détection des maladies des feuilles de pomme de terre par deep learning.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "CV", "FastAPI", "Docker"],
    details:
      "Leaf AI identifie les maladies des feuilles avec un modèle CNN, idéal pour les agriculteurs.",
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
];

const filters = ["All", "Featured", "Full-Stack", "AI/ML", "Web App", "Desktop App", "Education"];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : activeFilter === "Featured"
      ? projects.filter((project) => project.featured)
      : projects;

  return (
    <section id="projets" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-white">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl backdrop-blur lg:p-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Quelques réalisations</p>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Projets récents</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            Des réalisations concrètes montrant mes compétences en web, IA et développement produit.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-lg"
                  : "border border-slate-600 bg-slate-800/80 text-slate-200 hover:border-cyan-300 hover:text-cyan-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-xl"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-700">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-slate-900">
                    {project.featured ? "Featured" : "Projet"}
                  </span>
                  <span className="text-xs text-slate-400">Web App</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-600 px-2 py-0.5 text-[11px] text-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:from-cyan-400 hover:to-blue-400"
                  >
                    Voir détails
                  </button>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md border border-slate-600 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute right-3 top-3 z-10 rounded-full border border-slate-500 bg-slate-800 px-2 py-1 text-slate-200 hover:bg-slate-700"
              aria-label="Fermer"
            >
              ✕
            </button>

            <div className="relative h-48 w-full overflow-hidden bg-slate-900">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
                sizes="100vw"
                unoptimized
              />
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-5">
              <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
              <p className="mt-3 text-slate-200">{selectedProject.details}</p>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Technologies utilisées</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-slate-600 bg-slate-800 px-2 py-1 text-xs text-slate-100">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md bg-white px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  Voir le code
                </a>
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-slate-600 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-12 sm:px-6 lg:px-10">
      <section className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur sm:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">À propos</p>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              Bonjour, je suis <span className="text-cyan-400">[Ton Nom]</span>
            </h1>
            <p className="max-w-2xl text-slate-300">
              Développeur web fullstack passionné, je construis des expériences performantes et design avec Next.js,
              TypeScript, et Tailwind CSS. Je transforme les idées en sites rapides, accessibles et responsives.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-800/80 p-3 text-center shadow">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Compétences</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-left text-sm text-slate-200 sm:grid-cols-3">
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">Next.js</span>
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">TypeScript</span>
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">Tailwind</span>
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">React</span>
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">Node.js</span>
              <span className="rounded-lg bg-slate-700/40 px-2 py-1">API REST</span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4">
            <h2 className="text-lg font-semibold text-white">Mon parcours</h2>
            <p className="mt-2 text-slate-300 leading-relaxed">
              Après des projets en freelance et plusieurs MVPs, j'aide les startups & PME à lancer des sites modernes,
              maintenables et SEO-friendly. J’aime écrire du code propre, testé et performant.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-700 bg-slate-800/60 p-4">
            <h2 className="text-lg font-semibold text-white">Ce que je construis</h2>
            <ul className="mt-2 list-disc pl-5 text-slate-300 space-y-1">
              <li>Sites vitrines modernes</li>
              <li>Dashboards et web apps</li>
              <li>Intégration API / CMS</li>
              <li>Optimisation perf et accesibilité</li>
            </ul>
          </article>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Voir mon portfolio
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-cyan-400 px-4 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            Me contacter
          </Link>
        </div>
      </section>
    </main>
  );
}
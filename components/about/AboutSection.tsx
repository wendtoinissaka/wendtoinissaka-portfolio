"use client";

import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="a-propos" className="mx-auto mt-20 w-full max-w-6xl px-6 lg:px-0">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">À propos</p>
        {/* <h2 className="mt-2 text-4xl font-bold text-white md:text-5xl">À propos </h2> */}
      </div>

      <div className="mt-10 flex flex-col items-center gap-8 lg:flex-row lg:items-start">
        <div className="border-primary h-64 w-64 overflow-hidden rounded-2xl shadow-lg md:h-96 md:w-96 drop-shadow-[8px_8px_0_#7836cf]">
          <Image
            src="/images/profil.jpg"
            alt="Photo de Wendtoin"
            width={384}
            height={384}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex-1 text-center text-gray-300 lg:text-left">
          <h3 className="text-2xl font-bold text-cyan-300">Je suis Wendtoin, développeur Frontend</h3>

          <p className="mt-4 text-base text-slate-200">
            Je conçois des expériences digitales intelligentes en alliant design moderne et performance. Avec plus de projets réussis, j'accompagne les clients du concept à la production.
          </p>

          <p className="mt-3 text-base text-slate-200">
            J'utilise React, Next.js, TypeScript, Tailwind et Figma pour transformer des idées en interfaces rapides et accessibles.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
            <span className="rounded-full border border-cyan-300/50 bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-200">🚀 Rapide</span>
            <span className="rounded-full border border-cyan-300/50 bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-200">💡 Problèmes résolus</span>
            <span className="rounded-full border border-cyan-300/50 bg-slate-800 px-3 py-1 text-xs font-medium text-cyan-200">🤝 Travail en équipe</span>
          </div>
        </div>
      </div>
    </section>
  );
}

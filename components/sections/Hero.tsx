"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";

const professions = ["Développeur Frontend", "UI/UX Enthousiaste", "Créateur d'interfaces rapides"];

function TypeEffect() {
  const [text, setText] = useState("");
  const [phrase, setPhrase] = useState(0);
  const [letter, setLetter] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = professions[phrase % professions.length];
    let timeout = 120;

    if (deleting) timeout = 50;

    const tick = setTimeout(() => {
      const updated = deleting
        ? current.slice(0, letter - 1)
        : current.slice(0, letter + 1);
      setText(updated);

      if (!deleting && updated === current) {
        setDeleting(true);
      } else if (deleting && updated === "") {
        setDeleting(false);
        setPhrase((prev) => prev + 1);
      } else {
        setLetter(deleting ? letter - 1 : letter + 1);
      }
    }, timeout);

    return () => clearTimeout(tick);
  }, [letter, deleting, phrase]);

  return (
    <p className="mt-3 text-xl font-semibold text-cyan-300 md:text-4xl">
      {text}
      <span className="inline-block animate-blink">|</span>
    </p>
  );
}

export default function Hero() {
  return (
    <header className="relative h-screen ">
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="animate-gradientMove h-80 bg-gradient-to-br from-[#982cf0] to-[#581f86] opacity-30 blur-[120px]" />
        <div className="animate-gradientMove2 h-80 bg-gradient-to-br from-[#277752] to-[#02ffee] opacity-30 blur-[120px]" />
      </div>

      <main className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
        <h1 className="mt-10 text-4xl font-bold text-white text-shadow md:text-7xl">Salut ! je suis Wendtoin</h1>

        <TypeEffect />

        <p className="text-xs md:text-xl text-white max-w-sm md:max-w-xl font-semibold mt-3">
          Découvre mes projets, apprends à mieux me connaître, et si tu veux me contacter, je suis à un message.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a
            href="#projets"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:from-cyan-300 hover:to-blue-400"
          >
            Voir mes projets
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://drive.google.com"
            className="rounded-full border border-cyan-300/40 bg-slate-800 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-200"
          >
            Télécharger CV
          </a>
        </div>

        <div className="mt-4 flex gap-3 text-white justify-center">
          <a href="https://github.com/wendtoinissaka" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 bg-white/10 p-2 transition hover:bg-white/20"><Github className="h-5 w-5" /></a>
          <a href="https://www.linkedin.com/wendtoinissaka" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 bg-white/10 p-2 transition hover:bg-white/20"><Linkedin className="h-5 w-5" /></a>
          <a href="mailto:Wendtoinissaka@gmail.com" className="rounded-full border border-white/20 bg-white/10 p-2 transition hover:bg-white/20">✉</a>
        </div>
      </main>

      <style jsx>{`
        @keyframes gradientMove { 0% { transform: translateX(-20px) translateY(0); } 50% { transform: translateX(20px) translateY(-20px); } 100% { transform: translateX(-20px) translateY(0); } }
        .animate-gradientMove { animation: gradientMove 10s ease-in-out infinite alternate; }
        @keyframes gradientMove2 { 0% { transform: translateX(20px) translateY(0); } 50% { transform: translateX(-20px) translateY(20px); } 100% { transform: translateX(20px) translateY(0); } }
        .animate-gradientMove2 { animation: gradientMove2 10s ease-in-out infinite alternate; }
        .animate-blink { animation: blink 1s steps(2, start) infinite; }
        @keyframes blink { 50% { visibility: hidden; } }
      `}</style>
    </header>
  );
}

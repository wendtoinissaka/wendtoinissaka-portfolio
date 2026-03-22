import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between px-6 py-12 lg:flex-row lg:px-20">
        <a href="/" className="flex items-center">
          <h3 className="text-[#69c7c7] text-4xl font-bold drop-shadow-[1.5px_1.5px_0_#7836cf]">Wendtoin</h3>
        </a>

        <nav className="mb-4 lg:mb-0">
          <ul className="flex flex-col items-center space-y-2 text-gray-400 lg:flex-row lg:items-start lg:space-y-0 lg:space-x-6">
            <li>
              <a href="#hero" className="hover:text-[#552496] font-semibold">Accueil</a>
            </li>
            <li>
              <a href="#projets" className="hover:text-[#552496] font-semibold">Projets</a>
            </li>
            <li>
              <a href="#a-propos" className="hover:text-[#552496] font-semibold">À propos</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#552496] font-semibold">Contact</a>
            </li>
          </ul>
        </nav>

        <div className="flex space-x-4 text-white">
          <a href="https://www.linkedin.com/in/wendtoinissaka" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#7836cf]">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="https://github.com/wendtoinissaka" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#7836cf]">
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="w-full border-t border-gray-600 py-10 text-center text-sm text-gray-500">
        wendtoinissaka@gmail.com
      </div>
    </footer>
  );
}
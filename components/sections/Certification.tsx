// components/sections/CertificationSection.tsx
'use client';

import React, { useState } from 'react';
import { 
  X, 
  Eye, 
  Award, 
  Clock, 
  Zap, 
  FileText, 
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ChevronUp,
  ArrowRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// Types
interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  fileName: string;
  thumbnailName?: string; // Image de preview pour les PDF (optionnel)
  fileType: 'pdf' | 'image';
  skills: string[];
  verified?: boolean;
}

// Configuration de vos certificats
const certificates: Certificate[] = [
  {
    id: '1',
    title: 'Create a Dashboard with Power BI',
    issuer: 'GLS University | Koenig Solutions | Microsoft',
    date: 'November 2023',
    description: 'Participated in a hands-on workshop focused on building interactive dashboards using Microsoft Power BI.',
    fileName: 'powerbi-dashboard.pdf',
    thumbnailName: 'powerbi-dashboard-thumb.jpg', // Capture d'écran du PDF
    fileType: 'pdf',
    skills: ['Power BI', 'Data Visualization', 'Business Intelligence'],
    verified: true,
  },
  {
    id: '2',
    title: 'Green Skills & Artificial Intelligence Foundation',
    issuer: 'GLS University - Skills4Future Program',
    date: 'May 2024',
    description: 'Learned green technology, sustainable practices, and core AI concepts.',
    fileName: 'green-ai-foundation.jpg',
    fileType: 'image',
    skills: ['Sustainability', 'AI/ML', 'Computer Vision'],
    verified: true,
  },
  {
    id: '3',
    title: 'What is Generative AI?',
    issuer: 'LinkedIn',
    date: 'Jul 7, 2024',
    description: 'Strengthened problem-solving skills in Generative AI tools.',
    fileName: 'linkedin-genai.pdf',
    thumbnailName: 'linkedin-genai-thumb.jpg',
    fileType: 'pdf',
    skills: ['Generative AI', 'AI Tools'],
    verified: true,
  },
  {
    id: '4',
    title: 'React Advanced Patterns',
    issuer: 'Frontend Masters',
    date: 'March 2024',
    description: 'Advanced React patterns including hooks and performance optimization.',
    fileName: 'react-patterns.pdf',
    thumbnailName: 'react-patterns-thumb.jpg',
    fileType: 'pdf',
    skills: ['React', 'TypeScript'],
    verified: true,
  },
  {
    id: '5',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'January 2024',
    description: 'Foundational knowledge of AWS Cloud services and architecture.',
    fileName: 'aws-cloud.jpg',
    fileType: 'image',
    skills: ['AWS', 'Cloud Computing'],
    verified: true,
  },
  {
    id: '6',
    title: 'Python for Data Science',
    issuer: 'DataCamp',
    date: 'December 2023',
    description: 'Data manipulation and analysis using Python.',
    fileName: 'python-datascience.pdf',
    thumbnailName: 'python-datascience-thumb.jpg',
    fileType: 'pdf',
    skills: ['Python', 'Data Science'],
    verified: true,
  },
];

// Nombre de certificats à afficher sur la page d'accueil
const DISPLAY_LIMIT = 3;

export default function Certification() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  // Certificats à afficher (limités)
  const displayedCertificates = certificates.slice(0, DISPLAY_LIMIT);
  const hasMore = certificates.length > DISPLAY_LIMIT;

  const stats = [
    {
      icon: <Award className="w-6 h-6" />,
      value: `${certificates.length}+`,
      label: 'Certifications',
      color: 'from-blue-500 to-cyan-400',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      value: '5+',
      label: 'Years Learning',
      color: 'from-purple-500 to-pink-400',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      value: `${certificates.reduce((acc, cert) => acc + cert.skills.length, 0)}+`,
      label: 'Skills Mastered',
      color: 'from-orange-500 to-red-400',
    },
  ];

  const getFilePath = (fileName: string) => `/certificates/${fileName}`;

  // Récupère l'image de preview (thumbnail pour PDF, image directe sinon)
  const getPreviewImage = (cert: Certificate) => {
    if (cert.fileType === 'image') {
      return getFilePath(cert.fileName);
    }
    // Pour les PDF, utilise la thumbnail si disponible, sinon icône par défaut
    return cert.thumbnailName 
      ? getFilePath(cert.thumbnailName)
      : null;
  };

  const navigateCertificate = (direction: 'prev' | 'next') => {
    if (!selectedCert) return;
    const currentIndex = certificates.findIndex(c => c.id === selectedCert.id);
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % certificates.length
      : (currentIndex - 1 + certificates.length) % certificates.length;
    setSelectedCert(certificates[newIndex]);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCert) return;
      if (e.key === 'Escape') setSelectedCert(null);
      if (e.key === 'ArrowLeft') navigateCertificate('prev');
      if (e.key === 'ArrowRight') navigateCertificate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="relative min-h-screen bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Achievements & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4" />
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Professional certifications and achievements that validate my expertise
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/80 transition-all duration-300 hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-slate-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedCertificates.map((cert) => {
            const previewImage = getPreviewImage(cert);
            
            return (
              <div
                key={cert.id}
                className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
              >
                {/* Card Header with Preview */}
                <div 
                  onClick={() => setSelectedCert(cert)}
                  className="relative h-48 bg-slate-700/50 cursor-pointer overflow-hidden"
                >
                  {previewImage ? (
                    <>
                      <Image
                        src={previewImage}
                        alt={cert.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {/* Overlay PDF pour les thumbnails */}
                      {cert.fileType === 'pdf' && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      )}
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-500/10 to-orange-500/10 group-hover:from-red-500/20 group-hover:to-orange-500/20 transition-colors">
                      <FileText className="w-16 h-16 text-red-400 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-slate-400 text-sm font-medium">PDF Document</span>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>

                  {/* PDF Badge */}
                  {cert.fileType === 'pdf' && (
                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-red-500/80 backdrop-blur-sm rounded text-white text-xs font-medium flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      PDF
                    </div>
                  )}

                  {/* Verified Badge */}
                  {cert.verified && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-green-400 text-xs font-semibold">Verified</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm mb-1">
                    {cert.issuer}
                  </p>
                  
                  <p className="text-slate-500 text-xs mb-4">
                    {cert.date}
                  </p>

                  <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                    {cert.description}
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600 hover:border-slate-500 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="px-2.5 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bouton Voir Plus */}
        {hasMore && (
          <div className="flex justify-center">
            <Link
              href="/certificats"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
            >
              <span className="relative z-10">Voir tous les certificats</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        )}
      </div>

      {/* Modal Viewer */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="relative w-full max-w-5xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
              <div className="flex items-center gap-4 min-w-0">
                <h3 className="text-white font-bold text-lg truncate">{selectedCert.title}</h3>
                {selectedCert.verified && (
                  <span className="hidden sm:flex px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30 items-center gap-1 shrink-0">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    Verified
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => navigateCertificate('prev')}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Previous (←)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-slate-500 text-sm hidden sm:inline">
                  {certificates.findIndex(c => c.id === selectedCert.id) + 1} / {certificates.length}
                </span>
                <button
                  onClick={() => navigateCertificate('next')}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Next (→)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <a
                  href={getFilePath(selectedCert.fileName)}
                  download
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Download"
                >
                  <Download className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="relative h-[60vh] sm:h-[70vh] bg-slate-950 flex items-center justify-center overflow-hidden">
              {selectedCert.fileType === 'image' ? (
                <div className="relative w-full h-full">
                  <Image
                    src={getFilePath(selectedCert.fileName)}
                    alt={selectedCert.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 w-full h-full">
                  {selectedCert.thumbnailName ? (
                    <div className="relative w-full h-full max-w-3xl mb-6">
                      <Image
                        src={getFilePath(selectedCert.thumbnailName)}
                        alt={`Preview ${selectedCert.title}`}
                        fill
                        className="object-contain rounded-lg"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                      <FileText className="w-12 h-12 text-red-400" />
                    </div>
                  )}
                  <p className="text-white text-xl font-semibold mb-2">PDF Document</p>
                  <p className="text-slate-400 mb-8">
                    Consultez le certificat complet en ouvrant le PDF
                  </p>
                  <div className="flex gap-4">
                    <a
                      href={getFilePath(selectedCert.fileName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ouvrir le PDF
                    </a>
                    <a
                      href={getFilePath(selectedCert.fileName)}
                      download
                      className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Télécharger
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-slate-400 text-sm">
                    <span className="text-slate-500">Issued by:</span> {selectedCert.issuer}
                  </p>
                  <p className="text-slate-400 text-sm">
                    <span className="text-slate-500">Date:</span> {selectedCert.date}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-blue-500/25 z-40"
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </section>
  );
}

// // components/sections/CertificationSection.tsx
// 'use client';

// import React, { useState } from 'react';
// import { 
//   X, 
//   Eye, 
//   Award, 
//   Clock, 
//   Zap, 
//   FileText, 
//   ChevronLeft,
//   ChevronRight,
//   Download,
//   ExternalLink,
//   ChevronUp
// } from 'lucide-react';
// import Image from 'next/image';

// // Types
// interface Certificate {
//   id: string;
//   title: string;
//   issuer: string;
//   date: string;
//   description: string;
//   fileName: string; // Nom du fichier dans public/certificates/
//   fileType: 'pdf' | 'image';
//   skills: string[];
//   verified?: boolean;
// }

// // Configuration de vos certificats - Modifiez cette liste selon vos fichiers
// const certificates: Certificate[] = [
//   {
//     id: '1',
//     title: 'Create a Dashboard with Power BI',
//     issuer: 'GLS University | Koenig Solutions | Microsoft',
//     date: 'November 2023',
//     description: 'Participated in a hands-on workshop focused on building interactive dashboards using Microsoft Power BI, including data modeling, visualization, and report publishing.',
//     fileName: 'attestion_stage_brain_machine.pdf', // Mettez vos vrais noms de fichiers ici
//     fileType: 'pdf',
//     skills: ['Power BI', 'Data Visualization', 'Dashboard Creation', 'Business Intelligence', 'Data Modeling'],
//     verified: true,
//   },
//   {
//     id: '2',
//     title: 'Green Skills & Artificial Intelligence Foundation',
//     issuer: 'GLS University - Skills4Future Program',
//     date: 'May 2024',
//     description: 'Learned green technology, sustainable practices, and core AI concepts including ML, DL, and Computer Vision.',
//     fileName: 'profil.jpg',
//     fileType: 'image',
//     skills: ['Sustainability', 'AI/ML', 'Computer Vision', 'Green Skilling'],
//     verified: true,
//   },
//   {
//     id: '3',
//     title: 'What is Generative AI?',
//     issuer: 'LinkedIn',
//     date: 'Jul 7, 2024',
//     description: 'Strengthened problem-solving skills in Generative AI tools and Artificial Intelligence.',
//     fileName: 'linkedin-genai.pdf',
//     fileType: 'pdf',
//     skills: ['Generative AI', 'Generative AI Tools', 'Artificial Intelligence'],
//     verified: true,
//   },
//   {
//     id: '4',
//     title: 'React Advanced Patterns',
//     issuer: 'Frontend Masters',
//     date: 'March 2024',
//     description: 'Advanced React patterns including compound components, render props, and custom hooks.',
//     fileName: 'react-patterns.pdf',
//     fileType: 'pdf',
//     skills: ['React', 'TypeScript', 'Frontend'],
//     verified: true,
//   },
//   {
//     id: '5',
//     title: 'AWS Cloud Practitioner',
//     issuer: 'Amazon Web Services',
//     date: 'January 2024',
//     description: 'Foundational knowledge of AWS Cloud services, architecture, and best practices.',
//     fileName: 'aws-cloud.jpg',
//     fileType: 'image',
//     skills: ['AWS', 'Cloud Computing', 'DevOps'],
//     verified: true,
//   },
//   {
//     id: '6',
//     title: 'Python for Data Science',
//     issuer: 'DataCamp',
//     date: 'December 2023',
//     description: 'Data manipulation, visualization, and analysis using Python, pandas, and matplotlib.',
//     fileName: 'python-datascience.pdf',
//     fileType: 'pdf',
//     skills: ['Python', 'Data Science', 'Pandas'],
//     verified: true,
//   },
// ];

// export default function CertificationSection() {
//   const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

//   // Calcul des stats dynamiques
//   const stats = [
//     {
//       icon: <Award className="w-6 h-6" />,
//       value: `${certificates.length}+`,
//       label: 'Certifications',
//       color: 'from-blue-500 to-cyan-400',
//     },
//     {
//       icon: <Clock className="w-6 h-6" />,
//       value: '5+',
//       label: 'Years Learning',
//       color: 'from-purple-500 to-pink-400',
//     },
//     {
//       icon: <Zap className="w-6 h-6" />,
//       value: `${certificates.reduce((acc, cert) => acc + cert.skills.length, 0)}+`,
//       label: 'Skills Mastered',
//       color: 'from-orange-500 to-red-400',
//     },
//   ];

//   const getFilePath = (fileName: string) => `/certificats/${fileName}`;

//   const navigateCertificate = (direction: 'prev' | 'next') => {
//     if (!selectedCert) return;
//     const currentIndex = certificates.findIndex(c => c.id === selectedCert.id);
//     const newIndex = direction === 'next' 
//       ? (currentIndex + 1) % certificates.length
//       : (currentIndex - 1 + certificates.length) % certificates.length;
//     setSelectedCert(certificates[newIndex]);
//   };

//   // Gestion des touches clavier
//   React.useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (!selectedCert) return;
//       if (e.key === 'Escape') setSelectedCert(null);
//       if (e.key === 'ArrowLeft') navigateCertificate('prev');
//       if (e.key === 'ArrowRight') navigateCertificate('next');
//     };
//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [selectedCert]);

//   return (
//     <section id="certifications" className="relative min-h-screen bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
//       {/* Background Effects */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
//         <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
//       </div>

//       <div className="relative max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
//             Achievements & Certifications
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4" />
//           <p className="text-slate-400 text-lg max-w-2xl mx-auto">
//             Professional certifications and achievements that validate my expertise
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
//           {stats.map((stat, index) => (
//             <div
//               key={index}
//               className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/80 transition-all duration-300 hover:scale-105"
//             >
//               <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
//               <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-4 shadow-lg`}>
//                 {stat.icon}
//               </div>
//               <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
//               <p className="text-slate-400 font-medium">{stat.label}</p>
//             </div>
//           ))}
//         </div>

//         {/* Certificates Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {certificates.map((cert) => (
//             <div
//               key={cert.id}
//               className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
//             >
//               {/* Card Header with Preview */}
//               <div 
//                 onClick={() => setSelectedCert(cert)}
//                 className="relative h-48 bg-slate-700/50 cursor-pointer overflow-hidden"
//               >
//                 {cert.fileType === 'image' ? (
//                   <Image
//                     src={getFilePath(cert.fileName)}
//                     alt={cert.title}
//                     fill
//                     className="object-cover group-hover:scale-110 transition-transform duration-500"
//                   />
//                 ) : (
//                   <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-500/10 to-orange-500/10 group-hover:from-red-500/20 group-hover:to-orange-500/20 transition-colors">
//                     <FileText className="w-16 h-16 text-red-400 mb-2 group-hover:scale-110 transition-transform" />
//                     <span className="text-slate-400 text-sm font-medium">PDF Document</span>
//                   </div>
//                 )}
                
//                 {/* Hover Overlay */}
//                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                   <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
//                     <Eye className="w-5 h-5" />
//                   </button>
//                 </div>

//                 {/* Verified Badge */}
//                 {cert.verified && (
//                   <div className="absolute top-3 left-3 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
//                     <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
//                     <span className="text-green-400 text-xs font-semibold">Verified</span>
//                   </div>
//                 )}
//               </div>

//               {/* Card Content */}
//               <div className="p-5">
//                 <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
//                   {cert.title}
//                 </h3>
                
//                 <p className="text-slate-400 text-sm mb-1">
//                   {cert.issuer}
//                 </p>
                
//                 <p className="text-slate-500 text-xs mb-4">
//                   {cert.date}
//                 </p>

//                 <p className="text-slate-400 text-sm line-clamp-2 mb-4">
//                   {cert.description}
//                 </p>

//                 {/* Skills Tags */}
//                 <div className="flex flex-wrap gap-2">
//                   {cert.skills.slice(0, 3).map((skill, idx) => (
//                     <span
//                       key={idx}
//                       className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600 hover:border-slate-500 transition-colors"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                   {cert.skills.length > 3 && (
//                     <span className="px-2.5 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">
//                       +{cert.skills.length - 3}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Modal Viewer */}
//       {selectedCert && (
//         <div 
//           className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
//           onClick={() => setSelectedCert(null)}
//         >
//           <div 
//             className="relative w-full max-w-5xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
//               <div className="flex items-center gap-4 min-w-0">
//                 <h3 className="text-white font-bold text-lg truncate">{selectedCert.title}</h3>
//                 {selectedCert.verified && (
//                   <span className="hidden sm:flex px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full border border-green-500/30 items-center gap-1 shrink-0">
//                     <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
//                     Verified
//                   </span>
//                 )}
//               </div>
//               <div className="flex items-center gap-1 sm:gap-2">
//                 <button
//                   onClick={() => navigateCertificate('prev')}
//                   className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Previous (←)"
//                 >
//                   <ChevronLeft className="w-5 h-5" />
//                 </button>
//                 <span className="text-slate-500 text-sm hidden sm:inline">
//                   {certificates.findIndex(c => c.id === selectedCert.id) + 1} / {certificates.length}
//                 </span>
//                 <button
//                   onClick={() => navigateCertificate('next')}
//                   className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Next (→)"
//                 >
//                   <ChevronRight className="w-5 h-5" />
//                 </button>
//                 <a
//                   href={getFilePath(selectedCert.fileName)}
//                   download
//                   className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
//                   title="Download"
//                 >
//                   <Download className="w-5 h-5" />
//                 </a>
//                 <button
//                   onClick={() => setSelectedCert(null)}
//                   className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
//                   title="Close (Esc)"
//                 >
//                   <X className="w-5 h-5" />
//                 </button>
//               </div>
//             </div>

//             {/* Modal Content */}
//             <div className="relative h-[60vh] sm:h-[70vh] bg-slate-950 flex items-center justify-center overflow-hidden">
//               {selectedCert.fileType === 'image' ? (
//                 <div className="relative w-full h-full">
//                   <Image
//                     src={getFilePath(selectedCert.fileName)}
//                     alt={selectedCert.title}
//                     fill
//                     className="object-contain"
//                     priority
//                   />
//                 </div>
//               ) : (
//                 <div className="flex flex-col items-center justify-center text-center p-8">
//                   <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
//                     <FileText className="w-12 h-12 text-red-400" />
//                   </div>
//                   <p className="text-white text-xl font-semibold mb-2">PDF Document</p>
//                   <p className="text-slate-400 mb-8 max-w-md">
//                     Ce certificat est au format PDF. Vous pouvez le télécharger ou l&apos;ouvrir dans un nouvel onglet.
//                   </p>
//                   <div className="flex gap-4">
//                     <a
//                       href={getFilePath(selectedCert.fileName)}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
//                     >
//                       <ExternalLink className="w-4 h-4" />
//                       Ouvrir le PDF
//                     </a>
//                     <a
//                       href={getFilePath(selectedCert.fileName)}
//                       download
//                       className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
//                     >
//                       <Download className="w-4 h-4" />
//                       Télécharger
//                     </a>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Modal Footer */}
//             <div className="p-4 border-t border-slate-800 bg-slate-900/50">
//               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                 <div className="space-y-1">
//                   <p className="text-slate-400 text-sm">
//                     <span className="text-slate-500">Issued by:</span> {selectedCert.issuer}
//                   </p>
//                   <p className="text-slate-400 text-sm">
//                     <span className="text-slate-500">Date:</span> {selectedCert.date}
//                   </p>
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   {selectedCert.skills.map((skill, idx) => (
//                     <span
//                       key={idx}
//                       className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Scroll to top button */}
//       <button
//         onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//         className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-blue-500/25 z-40"
//       >
//         <ChevronUp className="w-6 h-6" />
//       </button>
//     </section>
//   );
// }
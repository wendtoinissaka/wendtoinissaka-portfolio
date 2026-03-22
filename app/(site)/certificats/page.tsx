// app/certificats/page.tsx
'use client';

import React, { useState } from 'react';
import { 
  X, 
  Eye, 
  Award, 
  FileText, 
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ArrowLeft,
  Search,
  Filter
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  fileName: string;
  thumbnailName?: string;
  fileType: 'pdf' | 'image';
  skills: string[];
  verified?: boolean;
  category?: string;
}

const certificates: Certificate[] = [
  {
    id: '1',
    title: 'Create a Dashboard with Power BI',
    issuer: 'GLS University | Koenig Solutions | Microsoft',
    date: 'November 2023',
    description: 'Participated in a hands-on workshop focused on building interactive dashboards using Microsoft Power BI, including data modeling, visualization, and report publishing.',
    fileName: 'powerbi-dashboard.pdf',
    thumbnailName: 'powerbi-dashboard-thumb.jpg',
    fileType: 'pdf',
    skills: ['Power BI', 'Data Visualization', 'Dashboard Creation', 'Business Intelligence', 'Data Modeling'],
    verified: true,
    category: 'Data',
  },
  {
    id: '2',
    title: 'Green Skills & Artificial Intelligence Foundation',
    issuer: 'GLS University - Skills4Future Program',
    date: 'May 2024',
    description: 'Learned green technology, sustainable practices, and core AI concepts including ML, DL, and Computer Vision.',
    fileName: 'green-ai-foundation.jpg',
    fileType: 'image',
    skills: ['Sustainability', 'AI/ML', 'Computer Vision', 'Green Skilling'],
    verified: true,
    category: 'AI',
  },
  {
    id: '3',
    title: 'What is Generative AI?',
    issuer: 'LinkedIn',
    date: 'Jul 7, 2024',
    description: 'Strengthened problem-solving skills in Generative AI tools and Artificial Intelligence.',
    fileName: 'linkedin-genai.pdf',
    thumbnailName: 'linkedin-genai-thumb.jpg',
    fileType: 'pdf',
    skills: ['Generative AI', 'Generative AI Tools', 'Artificial Intelligence'],
    verified: true,
    category: 'AI',
  },
  {
    id: '4',
    title: 'React Advanced Patterns',
    issuer: 'Frontend Masters',
    date: 'March 2024',
    description: 'Advanced React patterns including compound components, render props, and custom hooks.',
    fileName: 'react-patterns.pdf',
    thumbnailName: 'react-patterns-thumb.jpg',
    fileType: 'pdf',
    skills: ['React', 'TypeScript', 'Frontend'],
    verified: true,
    category: 'Development',
  },
  {
    id: '5',
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'January 2024',
    description: 'Foundational knowledge of AWS Cloud services, architecture, and best practices.',
    fileName: 'aws-cloud.jpg',
    fileType: 'image',
    skills: ['AWS', 'Cloud Computing', 'DevOps'],
    verified: true,
    category: 'Cloud',
  },
  {
    id: '6',
    title: 'Python for Data Science',
    issuer: 'DataCamp',
    date: 'December 2023',
    description: 'Data manipulation, visualization, and analysis using Python, pandas, and matplotlib.',
    fileName: 'python-datascience.pdf',
    thumbnailName: 'python-datascience-thumb.jpg',
    fileType: 'pdf',
    skills: ['Python', 'Data Science', 'Pandas'],
    verified: true,
    category: 'Data',
  },
];

const categories = ['All', 'AI', 'Data', 'Development', 'Cloud'];

export default function CertificatsPage() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = cert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.issuer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cert.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getFilePath = (fileName: string) => `/certificates/${fileName}`;
  
  const getPreviewImage = (cert: Certificate) => {
    if (cert.fileType === 'image') {
      return getFilePath(cert.fileName);
    }
    return cert.thumbnailName ? getFilePath(cert.thumbnailName) : null;
  };

  const navigateCertificate = (direction: 'prev' | 'next') => {
    if (!selectedCert) return;
    const currentIndex = filteredCertificates.findIndex(c => c.id === selectedCert.id);
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredCertificates.length
      : (currentIndex - 1 + filteredCertificates.length) % filteredCertificates.length;
    setSelectedCert(filteredCertificates[newIndex]);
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
  }, [selectedCert, filteredCertificates]);

  return (
    <main className="min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Tous mes certificats
              </h1>
              <p className="text-slate-400 text-lg">
                {certificates.length} certifications professionnelles et formations
              </p>
            </div>

            {/* Stats rapides */}
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{certificates.length}</div>
                <div className="text-slate-500 text-sm">Certificats</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">
                  {new Set(certificates.flatMap(c => c.skills)).size}
                </div>
                <div className="text-slate-500 text-sm">Compétences</div>
              </div>
            </div>
          </div>
        </div>

        {/* Filtres et Recherche */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Rechercher un certificat, une compétence..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((cert) => {
              const previewImage = getPreviewImage(cert);
              
              return (
                <div
                  key={cert.id}
                  className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
                >
                  <div 
                    onClick={() => setSelectedCert(cert)}
                    className="relative h-56 bg-slate-700/50 cursor-pointer overflow-hidden"
                  >
                    {previewImage ? (
                      <>
                        <Image
                          src={previewImage}
                          alt={cert.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {cert.fileType === 'pdf' && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        )}
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-red-500/10 to-orange-500/10">
                        <FileText className="w-16 h-16 text-red-400 mb-2" />
                        <span className="text-slate-400 text-sm font-medium">PDF</span>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110">
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>

                    {cert.fileType === 'pdf' && (
                      <div className="absolute bottom-3 right-3 px-2 py-1 bg-red-500/80 backdrop-blur-sm rounded text-white text-xs font-medium flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        PDF
                      </div>
                    )}

                    {cert.verified && (
                      <div className="absolute top-3 left-3 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-green-400 text-xs font-semibold">Verified</span>
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm mb-1">{cert.issuer}</p>
                    <p className="text-slate-500 text-xs mb-4">{cert.date}</p>

                    <p className="text-slate-400 text-sm line-clamp-2 mb-4">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <Filter className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">Aucun certificat ne correspond à votre recherche</p>
          </div>
        )}

        {/* Modal */}
        {selectedCert && (
          <div 
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <div 
              className="relative w-full max-w-5xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-800">
                <h3 className="text-white font-bold text-lg truncate pr-4">{selectedCert.title}</h3>
                <div className="flex items-center gap-2">
                  <button onClick={() => navigateCertificate('prev')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-slate-500 text-sm">
                    {filteredCertificates.findIndex(c => c.id === selectedCert.id) + 1} / {filteredCertificates.length}
                  </span>
                  <button onClick={() => navigateCertificate('next')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <a href={getFilePath(selectedCert.fileName)} download className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white">
                    <Download className="w-5 h-5" />
                  </a>
                  <button onClick={() => setSelectedCert(null)} className="p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative h-[60vh] sm:h-[70vh] bg-slate-950 flex items-center justify-center overflow-hidden">
                {selectedCert.fileType === 'image' ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={getFilePath(selectedCert.fileName)}
                      alt={selectedCert.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8 w-full h-full">
                    {selectedCert.thumbnailName && (
                      <div className="relative w-full h-64 sm:h-96 max-w-3xl mb-6">
                        <Image
                          src={getFilePath(selectedCert.thumbnailName)}
                          alt={`Preview ${selectedCert.title}`}
                          fill
                          className="object-contain rounded-lg"
                        />
                      </div>
                    )}
                    <p className="text-white text-xl font-semibold mb-2">PDF Document</p>
                    <div className="flex gap-4 mt-4">
                      <a
                        href={getFilePath(selectedCert.fileName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Ouvrir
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

              <div className="p-4 border-t border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-slate-400 text-sm"><span className="text-slate-500">Issued by:</span> {selectedCert.issuer}</p>
                    <p className="text-slate-400 text-sm"><span className="text-slate-500">Date:</span> {selectedCert.date}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
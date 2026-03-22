// components/sections/BlogSection.tsx
'use client';

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  ChevronUp,
  Tag,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// Types
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  featured?: boolean;
  slug: string;
}

// Configuration de vos articles de blog
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How I Built an AI-Powered Pharmacy Web App Using the MERN Stack',
    excerpt: 'A comprehensive journey through building iPharm — a full-stack web platform with AI-powered recommendations, location-based filtering, and real-time inventory management.',
    date: 'Mar 15, 2024',
    readTime: '8 min read',
    image: '/blog/pharmacy-app.jpg', // Placez vos images dans public/blog/
    tags: ['MERN Stack', 'AI/ML', 'Full-Stack'],
    featured: true,
    slug: 'ai-pharmacy-mern-stack',
  },
  {
    id: '2',
    title: 'Building Scalable APIs with Next.js 14 and Prisma',
    excerpt: 'Learn how to leverage the latest Next.js features with Prisma ORM to build type-safe, scalable APIs with excellent developer experience.',
    date: 'Feb 28, 2024',
    readTime: '6 min read',
    image: '/blog/nextjs-api.jpg',
    tags: ['Next.js', 'Prisma', 'API Design'],
    slug: 'scalable-apis-nextjs-prisma',
  },
  {
    id: '3',
    title: 'Mastering Power BI: From Data to Dashboard',
    excerpt: 'A deep dive into Power BI capabilities, including data modeling, DAX calculations, and creating interactive visualizations for business intelligence.',
    date: 'Jan 20, 2024',
    readTime: '10 min read',
    image: '/blog/powerbi-dashboard.jpg',
    tags: ['Power BI', 'Data Visualization', 'Business Intelligence'],
    slug: 'mastering-power-bi',
  },
  {
    id: '4',
    title: 'Green AI: Sustainable Practices in Machine Learning',
    excerpt: 'Exploring how to reduce the carbon footprint of AI models while maintaining performance through efficient architectures and green computing.',
    date: 'Dec 12, 2023',
    readTime: '7 min read',
    image: '/blog/green-ai.jpg',
    tags: ['Green AI', 'Sustainability', 'Machine Learning'],
    slug: 'green-ai-sustainable',
  },
  {
    id: '5',
    title: 'TypeScript Best Practices for Large Scale Applications',
    excerpt: 'Essential patterns and practices for maintaining type safety and code quality in enterprise-level TypeScript applications.',
    date: 'Nov 05, 2023',
    readTime: '12 min read',
    image: '/blog/typescript-best-practices.jpg',
    tags: ['TypeScript', 'Architecture', 'Best Practices'],
    slug: 'typescript-best-practices',
  },
  {
    id: '6',
    title: 'Deploying Full-Stack Apps on Vercel: A Complete Guide',
    excerpt: 'Step-by-step guide to deploying Next.js applications with serverless functions, databases, and custom domains on Vercel.',
    date: 'Oct 18, 2023',
    readTime: '9 min read',
    image: '/blog/vercel-deployment.jpg',
    tags: ['DevOps', 'Vercel', 'Deployment'],
    slug: 'deploying-vercel-guide',
  },
];

// Nombre d'articles à afficher initialement
const POSTS_PER_PAGE = 3;

export default function Blog() {
  const [visiblePosts, setVisiblePosts] = useState(POSTS_PER_PAGE);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const displayedPosts = blogPosts.slice(0, visiblePosts);
  const hasMore = visiblePosts < blogPosts.length;
  const featuredPost = blogPosts.find(post => post.featured) || blogPosts[0];

  const loadMore = () => {
    setVisiblePosts(prev => Math.min(prev + 3, blogPosts.length));
  };

  const navigatePost = (direction: 'prev' | 'next') => {
    if (!selectedPost) return;
    const currentIndex = blogPosts.findIndex(p => p.id === selectedPost.id);
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % blogPosts.length
      : (currentIndex - 1 + blogPosts.length) % blogPosts.length;
    setSelectedPost(blogPosts[newIndex]);
  };

  // Gestion clavier pour le modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPost) return;
      if (e.key === 'Escape') setSelectedPost(null);
      if (e.key === 'ArrowLeft') navigatePost('prev');
      if (e.key === 'ArrowRight') navigatePost('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPost]);

  return (
    <section id="blog" className="relative min-h-screen bg-slate-900 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Latest Blog Posts
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-4" />
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Insights, tutorials, and experiences from my development journey
          </p>
        </div>

        {/* Featured Post (Premier article en grand) */}
        {visiblePosts >= 1 && (
          <div className="mb-12">
            <div className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div 
                  onClick={() => setSelectedPost(featuredPost)}
                  className="relative h-64 md:h-full min-h-[300px] cursor-pointer overflow-hidden"
                >
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent md:bg-gradient-to-r" />
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                    Featured
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-slate-400 text-sm mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {featuredPost.title}
                  </h3>

                  <p className="text-slate-400 text-lg mb-6 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-slate-700/50 text-slate-300 text-sm rounded-full border border-slate-600 flex items-center gap-1.5"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setSelectedPost(featuredPost)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <Link
                      href={`/blog/${featuredPost.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Full
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Grid des autres articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayedPosts.slice(1).map((post) => (
            <article
              key={post.id}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 flex flex-col"
            >
              {/* Image */}
              <div 
                onClick={() => setSelectedPost(post)}
                className="relative h-48 cursor-pointer overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                    Read Article
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-slate-500 text-xs mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-white font-bold text-lg mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-slate-400 text-sm line-clamp-3 mb-4 flex-1">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                  {post.tags.length > 3 && (
                    <span className="px-2.5 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full">
                      +{post.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Read More Button */}
                <button
                  onClick={() => setSelectedPost(post)}
                  className="w-full mt-auto py-2.5 border border-slate-600 hover:border-blue-500 hover:bg-blue-500/10 text-slate-300 hover:text-blue-400 rounded-lg font-medium transition-all flex items-center justify-center gap-2 group/btn"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && (
          <div className="flex justify-center">
            <button
              onClick={loadMore}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-slate-500 rounded-full text-white font-semibold transition-all hover:scale-105"
            >
              <span>Load More Articles</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {/* View All Blog Link */}
        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            View all blog posts
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Quick View Modal */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative h-64 sm:h-80">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
              
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
              >
                <span className="sr-only">Close</span>
                ×
              </button>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="flex items-center gap-4 text-slate-300 text-sm mb-3">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {selectedPost.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {selectedPost.readTime}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedPost.title}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 overflow-y-auto max-h-[40vh]">
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedPost.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {selectedPost.excerpt}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/blog/${selectedPost.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                >
                  Read Full Article
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigatePost('prev');
                }}
                className="w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors pointer-events-auto"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigatePost('next');
                }}
                className="w-12 h-12 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors pointer-events-auto"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 hover:shadow-blue-500/25 z-40"
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </section>
  );
}
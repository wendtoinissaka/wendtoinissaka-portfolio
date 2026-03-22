// app/blog/page.tsx
'use client';

import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Search,
  Tag,
  ArrowLeft,
  Grid,
  List
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  featured?: boolean;
  slug: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'How I Built an AI-Powered Pharmacy Web App Using the MERN Stack',
    excerpt: 'A comprehensive journey through building iPharm — a full-stack web platform with AI-powered recommendations, location-based filtering, and real-time inventory management.',
    date: 'Mar 15, 2024',
    readTime: '8 min read',
    image: '/blog/pharmacy-app.jpg',
    tags: ['MERN Stack', 'AI/ML', 'Full-Stack', 'React'],
    featured: true,
    slug: 'ai-pharmacy-mern-stack',
    category: 'Full-Stack',
  },
  {
    id: '2',
    title: 'Building Scalable APIs with Next.js 14 and Prisma',
    excerpt: 'Learn how to leverage the latest Next.js features with Prisma ORM to build type-safe, scalable APIs with excellent developer experience.',
    date: 'Feb 28, 2024',
    readTime: '6 min read',
    image: '/blog/nextjs-api.jpg',
    tags: ['Next.js', 'Prisma', 'API Design', 'TypeScript'],
    slug: 'scalable-apis-nextjs-prisma',
    category: 'Backend',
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
    category: 'Data',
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
    category: 'AI',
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
    category: 'Development',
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
    category: 'DevOps',
  },
];

const categories = ['All', 'Full-Stack', 'Backend', 'Frontend', 'AI', 'Data', 'DevOps'];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
            Back to Home
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Blog
              </h1>
              <p className="text-slate-400 text-lg">
                Thoughts, tutorials, and insights from my development journey
              </p>
            </div>
            
            <div className="text-slate-500">
              {filteredPosts.length} articles
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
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

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Posts Grid/List */}
        {filteredPosts.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
          }>
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className={`group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 ${
                  viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-1/3 h-48 md:h-auto' : 'h-48'}`}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {post.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                      FEATURED
                    </div>
                  )}
                </div>

                <div className={`p-6 flex flex-col ${viewMode === 'list' ? 'md:w-2/3' : ''}`}>
                  <div className="flex items-center gap-4 text-slate-500 text-sm mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-slate-400 mb-4 line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded-full border border-slate-600 flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors mt-auto"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">No articles found matching your criteria</p>
          </div>
        )}
      </div>
    </main>
  );
}

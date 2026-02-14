'use client';

import { useState } from 'react';
import { Navbar } from '../sections/Navbar';
import { motion } from 'framer-motion';
import { posts } from '../data';
import Footer from '../components/Footer';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['All', 'Luxury Cars', 'Travel', 'Lifestyle', 'Industry News'];
  
  const featuredPost = {
    id: 1,
    title: 'The Art of Luxury Travel: Exploring Europe in a Supercar',
    excerpt: 'Discover how the finest automobiles transform your journey through the most scenic routes of the continent.',
    image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&q=80',
    category: 'Travel',
    date: 'Feb 10, 2026',
    readTime: '8 min read',
    author: 'Marcus Chen'
  };

  

  const filteredPosts = activeCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category.toLowerCase() === activeCategory);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <Navbar/>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <motion.div 
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}>
          <motion.div
           initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.2 }}
           className="mb-3 text-sm tracking-[0.3em] text-white/40 uppercase">
            Our Journal
          </motion.div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extralight mb-6 tracking-tight">
            Stories of
            <br />
            <span className="font-semibold italic">Luxury & Motion</span>
          </h1>
          <motion.p    initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.3 }} className="text-xl text-white/60 max-w-2xl font-light">
            Insights, adventures, and expert perspectives from the world of premium automotive experiences.
          </motion.p>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="relative group cursor-pointer overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
            <img 
              src={featuredPost.image} 
              alt={featuredPost.title}
              className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 right-0 z-20 p-12">
              <div className="mb-4 flex items-center gap-4 text-sm">
                <span className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20">
                  {featuredPost.category}
                </span>
                <span className="text-white/60">{featuredPost.date}</span>
                <span className="text-white/60">•</span>
                <span className="text-white/60">{featuredPost.readTime}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-light mb-4 max-w-3xl">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-white/70 mb-6 max-w-2xl">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/20"></div>
                <span className="text-sm text-white/80">{featuredPost.author}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-6 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className={`px-6 py-2.5 text-sm whitespace-nowrap transition-all ${
                  activeCategory === category.toLowerCase()
                    ? 'bg-white text-black font-medium'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article 
                key={post.id}
                className="group cursor-pointer"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="relative overflow-hidden mb-6 aspect-[4/3]">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
                </div>
                <div className="flex items-center gap-3 mb-3 text-xs">
                  <span className="text-white/40">{post.category}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-white/40">{post.date}</span>
                  <span className="text-white/20">•</span>
                  <span className="text-white/40">{post.readTime}</span>
                </div>
                <h3 className="text-2xl font-light mb-3 group-hover:text-white/70 transition-colors">
                  {post.title}
                </h3>
                <p className="text-white/60 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10"></div>
                  <span className="text-sm text-white/50">{post.author}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="px-6 py-24 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-4 text-sm tracking-[0.3em] text-white/40 uppercase">
            Stay Informed
          </div>
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-white/60 mb-12 text-lg">
            Receive exclusive insights, luxury travel guides, and the latest from the world of premium automotive.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors"
            />
            <button 
              type="submit"
              className="px-8 py-4 bg-white text-black font-medium hover:bg-white/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
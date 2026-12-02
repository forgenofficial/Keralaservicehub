import React from 'react';
import { initialBlogPosts } from '../data/initialData';
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
          Kerala Service Hub Blog & Guides
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Practical home care checklists, monsoon maintenance advice, and energy saving tips written by local technicians.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {initialBlogPosts.map(post => (
          <div key={post.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="h-44 bg-slate-100 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-bold text-black font-bold uppercase">{post.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.readTime}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-slate-900 leading-snug">{post.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{post.excerpt}</p>
              </div>
            </div>

            <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>{post.author}</span>
              <span className="font-bold text-black font-bold flex items-center gap-1">
                Read &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

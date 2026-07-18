import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Search, Filter } from 'lucide-react';
import { projects } from '../data';

const categories = ['All', 'Web Development', 'Data Science', 'Machine Learning', 'Desktop Applications', 'Other'];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 bg-slate-900/30 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4">Project Matrix</h3>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
            Featured Systems
          </h2>
          <p className="text-sm text-slate-400">
            A selection of my recent work across web development, data science, and machine learning.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-colors border ${
                  activeCategory === category
                    ? 'bg-[#2563EB]/20 text-[#38BDF8] border-[#2563EB]/50'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-3 w-3 text-slate-500" />
            </div>
            <input
              type="text"
              placeholder="SEARCH MATRIX..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-4 py-1.5 bg-slate-900 border border-slate-800 rounded text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#38BDF8] text-white transition-colors"
            />
          </div>
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden hover:border-[#38BDF8]/50 transition-colors group flex flex-col h-full"
              >
                <div className="relative h-40 overflow-hidden border-b border-slate-800 bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  
                  <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 text-white rounded hover:bg-[#2563EB] transition-colors border border-slate-700">
                        <Github size={16} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 text-white rounded hover:bg-[#38BDF8] hover:text-slate-900 transition-colors border border-slate-700">
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-[#0F172A]/80 border border-slate-700 text-[#38BDF8] text-[9px] font-bold uppercase tracking-wider rounded backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-white line-clamp-1">{project.title}</h3>
                    <span className="text-[10px] text-slate-500 font-mono bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">{project.date}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mb-4 flex-grow line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-[9px] font-bold text-[#38BDF8] mb-1.5 uppercase tracking-widest">Key Features</h4>
                    <ul className="text-[11px] text-slate-300 space-y-1 border-l border-slate-800 pl-2">
                      {project.features.slice(0, 2).map((feature, i) => (
                        <li key={i} className="truncate before:content-['>'] before:mr-1.5 before:text-slate-600 before:font-mono">{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-slate-800">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 text-[9px] font-bold rounded uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 text-[9px] font-bold rounded uppercase tracking-wider">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 dark:text-slate-400 text-lg">No projects found matching your criteria.</p>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-4 text-primary hover:underline font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

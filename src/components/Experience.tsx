import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../data';

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#0F172A] border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4">Career Path</h3>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
            Timeline of Impact
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 md:p-8">
              <div className="space-y-8 relative">
                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-800"></div>
                {experiences.map((exp, index) => (
                  <motion.div 
                    key={exp.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-8"
                  >
                    <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-4 border-[#0F172A] ${index === 0 ? 'bg-[#2563EB]' : 'bg-slate-700'}`}></div>
                    
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                      <h4 className="text-sm font-bold text-white">{exp.role} <span className="text-[#38BDF8]">@ {exp.company}</span></h4>
                      <span className="text-[10px] font-mono text-slate-500 uppercase">{exp.duration}</span>
                    </div>
                    
                    <div className="space-y-4 mt-3">
                      <div>
                        <ul className="text-[11px] text-slate-400 space-y-1 border-l border-slate-800 pl-3">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i} className="leading-relaxed before:content-['>'] before:mr-1.5 before:text-slate-600 before:font-mono">{resp}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="pt-2 border-t border-slate-800/50">
                        <h5 className="text-[9px] font-bold text-slate-500 mb-1.5 uppercase tracking-widest">Key Achievements</h5>
                        <ul className="text-[11px] text-slate-300 space-y-1">
                          {exp.achievements.map((achieve, i) => (
                            <li key={i} className="leading-relaxed flex items-start"><span className="text-[#38BDF8] mr-1.5 font-bold">✓</span> {achieve}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { education, certifications } from '../data';

export function Education() {
  return (
    <section id="education" className="py-24 bg-[#0F172A] border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Education Column */}
          <div>
            <div className="mb-8">
              <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-2">Academic Background</h3>
              <div className="flex items-center space-x-3">
                <GraduationCap className="w-5 h-5 text-white" />
                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Education</h2>
              </div>
            </div>

            <div className="space-y-4">
              {education.map((edu, index) => (
                <motion.div 
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 hover:border-[#38BDF8]/30 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-white pr-4">{edu.degree}</h3>
                    <div className="flex items-center text-[10px] font-mono text-[#38BDF8] bg-[#0F172A] border border-slate-800 px-2 py-0.5 rounded whitespace-nowrap">
                      {edu.duration}
                    </div>
                  </div>
                  
                  <h4 className="text-[11px] font-medium text-slate-400 mb-4 uppercase tracking-wider">
                    {edu.institution}
                  </h4>

                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <div>
                      <h5 className="text-[9px] font-bold text-slate-500 mb-2 uppercase tracking-widest">Key Coursework</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((course, i) => (
                          <span key={i} className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-300 font-mono">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                    {edu.achievements.length > 0 && (
                      <div>
                        <h5 className="text-[9px] font-bold text-slate-500 mb-1.5 uppercase tracking-widest">Achievements</h5>
                        <ul className="text-[11px] text-slate-300 space-y-1 pl-1">
                          {edu.achievements.map((achieve, i) => (
                            <li key={i} className="leading-relaxed flex items-start"><span className="text-[#38BDF8] mr-1.5 font-bold">✓</span> {achieve}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div id="certifications">
            <div className="mb-8 mt-12 lg:mt-0">
              <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-2">Professional Credentials</h3>
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-white" />
                <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">Certifications</h2>
              </div>
            </div>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <motion.div 
                  key={cert.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex items-start space-x-4 bg-slate-900/80 p-4 rounded-xl border border-slate-800 hover:border-[#38BDF8]/50 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#0F172A] rounded flex items-center justify-center border border-slate-800 group-hover:border-[#38BDF8]/50 transition-colors">
                    <Award size={18} className="text-[#38BDF8]" />
                  </div>
                  <div className="flex-grow pt-0.5">
                    <h3 className="text-xs font-bold text-white leading-tight mb-1 group-hover:text-[#38BDF8] transition-colors">
                      {cert.name}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[11px] text-slate-400">
                      <span className="uppercase tracking-wider">{cert.organization}</span>
                      <span className="flex items-center mt-1 sm:mt-0 font-mono text-slate-500 text-[10px]">
                        Issued {cert.issueDate}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
        
      </div>
    </section>
  );
}

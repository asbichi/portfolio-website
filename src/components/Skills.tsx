import React from 'react';
import { motion } from 'motion/react';
import { skillCategories } from '../data';

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0F172A] border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4">Technical Proficiency</h3>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
            Skills & Expertise
          </h2>
          <p className="text-sm text-slate-400">
            A comprehensive overview of my technical toolkit, ranging from programming languages to specialized frameworks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-6">
                  {category.title}
                </h3>
                
                <div className="space-y-5">
                  {category.skills.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-[11px] mb-1.5">
                        <span className="text-slate-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-white font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                          className="bg-gradient-to-r from-[#2563EB] to-[#38BDF8] h-full rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Code, Database, BrainCircuit, Users } from 'lucide-react';
import { profileData } from '../data';

const highlights = [
  {
    icon: <BrainCircuit size={24} className="text-primary" />,
    title: "Data Science",
    description: "Extracting actionable insights from complex datasets using advanced machine learning models."
  },
  {
    icon: <Code size={24} className="text-primary" />,
    title: "Full-Stack Dev",
    description: "Building robust, scalable, and secure web applications from frontend to backend architecture."
  },
  {
    icon: <Database size={24} className="text-primary" />,
    title: "Database Design",
    description: "Architecting efficient data structures using both SQL and NoSQL databases for performance."
  },
  {
    icon: <Users size={24} className="text-primary" />,
    title: "IT Instruction",
    description: "Mentoring and teaching the next generation of tech professionals with hands-on learning."
  }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-slate-900/30 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4">About Me</h3>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Bridging the gap between <span className="text-[#38BDF8]">Data</span> and <span className="text-[#38BDF8]">Web Applications</span>
            </h2>
            <div className="space-y-4 text-sm text-slate-400 leading-relaxed border-l-2 border-slate-800 pl-4">
              <p>
                {profileData.bio}
              </p>
              <p>
                With a background that spans predictive analytics, backend architecture, and frontend user interfaces, I bring a holistic perspective to software development. I believe that the best applications are not just technically sound, but also leverage data to provide intuitive and intelligent user experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Projects</p>
                <p className="text-2xl font-bold text-white">50+</p>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Students</p>
                <p className="text-2xl font-bold text-white">200+</p>
              </div>
            </div>
          </motion.div>
          
          <div className="w-full lg:w-1/2">
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group flex flex-col items-start"
                >
                  <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center mb-4 text-[#38BDF8] group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

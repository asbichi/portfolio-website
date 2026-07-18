import React from 'react';
import { motion } from 'motion/react';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Twitter, Mail, Download, ArrowRight } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { profileData } from '../data';

export function Hero() {
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'github': return <Github size={20} />;
      case 'linkedin': return <Linkedin size={20} />;
      case 'twitter': return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
          <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865l8.875 11.633Z"/>
        </svg>
      );
      case 'whatsapp': return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      );
      case 'tiktok': return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
        </svg>
      );
      case 'mail': return <Mail size={20} />;
      default: return null;
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0F172A]">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#2563EB]/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-[#38BDF8]/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 text-center lg:text-left space-y-8"
          >
            <div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4"
              >
                System Initialized
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight"
              >
                {profileData.name}
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 font-medium h-16 sm:h-auto"
              >
                <TypeAnimation
                  sequence={[
                    profileData.titles[0],
                    2000,
                    profileData.titles[1],
                    2000,
                    profileData.titles[2],
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-primary"
                />
              </motion.div>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-slate-400 text-sm max-w-2xl mx-auto lg:mx-0 leading-relaxed border-l-2 border-slate-800 pl-4"
            >
              {profileData.careerObjectives}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <ScrollLink
                to="projects"
                smooth={true}
                duration={500}
                offset={-70}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#2563EB] text-white text-[11px] font-bold rounded-md hover:bg-[#1D4ED8] transition-colors uppercase tracking-widest flex items-center justify-center cursor-pointer"
              >
                View Projects
                <ArrowRight size={14} className="ml-2" />
              </ScrollLink>
              <a 
                href={profileData.resumeUrl}
                download
                className="w-full sm:w-auto px-6 py-2.5 bg-slate-800 text-slate-300 text-[11px] font-bold rounded-md hover:bg-slate-700 hover:text-white transition-colors uppercase tracking-widest flex items-center justify-center cursor-pointer border border-slate-700"
              >
                Download CV
                <Download size={14} className="ml-2" />
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center lg:justify-start space-x-5 pt-4"
            >
              {profileData.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary rounded-full shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                  aria-label={social.platform}
                >
                  {getIcon(social.icon)}
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-5/12 max-w-md mx-auto relative"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/50 p-4">
               <div className="w-full h-full rounded-lg overflow-hidden border border-slate-800 relative">
                 <img 
                   src="https://i.ibb.co/4ZcvpJS8/bichi.jpg" 
                   alt={profileData.name}
                   className="object-cover w-full h-full opacity-80"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent"></div>
               </div>
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur border border-slate-800 p-4 rounded-xl shadow-xl flex items-center space-x-3"
            >
              <div className="text-2xl font-bold text-white">{profileData.yearsOfExperience}+</div>
              <div className="text-[10px] font-bold text-[#38BDF8] tracking-widest uppercase leading-tight">
                Years<br/>Experience
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

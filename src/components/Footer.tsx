import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { profileData } from '../data';

export function Footer() {
  const currentYear = new Date().getFullYear();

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

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'About', to: 'about' },
    { name: 'Projects', to: 'projects' },
    { name: 'Experience', to: 'experience' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <footer className="bg-[#0F172A] pt-16 pb-8 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)] opacity-20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12 border-b border-slate-800 pb-12">
          
          <div className="text-center md:text-left max-w-sm">
            <ScrollLink
              to="home"
              smooth={true}
              duration={500}
              className="cursor-pointer text-xl font-bold tracking-tighter text-white block mb-4"
            >
              <span className="text-[#38BDF8]">SYS</span>.PORTFOLIO
            </ScrollLink>
            <p className="text-slate-400 leading-relaxed text-[11px] font-mono">
              Building intelligent, scalable, and user-centric applications while bridging the gap between data science and full-stack development.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[10px] text-slate-500 font-bold mb-4 uppercase tracking-widest">Navigation</h4>
            <ul className="flex flex-wrap justify-center md:flex-col gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <ScrollLink
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    className="text-slate-400 hover:text-[#38BDF8] transition-colors cursor-pointer text-xs font-mono uppercase"
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-[10px] text-slate-500 font-bold mb-4 uppercase tracking-widest">Connect</h4>
            <div className="flex space-x-3">
              {profileData.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-[#38BDF8] hover:border-[#38BDF8] rounded transition-all"
                  aria-label={social.platform}
                >
                  {getIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-600 uppercase tracking-wider">
          <p>&copy; {currentYear} {profileData.name}. All rights reserved.</p>
          <p>System Online <span className="inline-block w-2 h-2 bg-[#38BDF8] rounded-full ml-1 animate-pulse"></span></p>
        </div>
      </div>
    </footer>
  );
}

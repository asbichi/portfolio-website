import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import { Send, MapPin, Phone, Mail, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { profileData } from '../data';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if env vars are present, if not simulate success for preview
    if (!import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.VITE_EMAILJS_SERVICE_ID.includes('your_service_id_here')) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        toast.success("Message sent successfully! (Simulated)");
        if (formRef.current) formRef.current.reset();
      }, 1500);
      return;
    }

    setIsSubmitting(true);
    
    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current!,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
      .then((result) => {
          setIsSubmitting(false);
          toast.success("Message sent successfully! I will get back to you soon.");
          if (formRef.current) formRef.current.reset();
      }, (error) => {
          setIsSubmitting(false);
          toast.error("Failed to send message. Please try again later.");
          console.error(error.text);
      });
  };

  return (
    <section id="contact" className="py-24 bg-[#0F172A] border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-[10px] text-[#38BDF8] font-bold tracking-widest uppercase mb-4">Get In Touch</h3>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
            Let's Work Together
          </h2>
          <p className="text-sm text-slate-400">
            Have a project in mind or want to explore collaboration opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-xl h-full">
              <h3 className="text-sm font-bold text-white mb-6 tracking-tight">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-[#0F172A] border border-slate-800 rounded text-[#38BDF8] flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Email</h4>
                    <a href={`mailto:${profileData.email}`} className="text-xs font-mono text-white hover:text-[#38BDF8] transition-colors">
                      {profileData.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-[#0F172A] border border-slate-800 rounded text-[#38BDF8] flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Phone</h4>
                    <a href={`tel:${profileData.phone}`} className="text-xs font-mono text-white hover:text-[#38BDF8] transition-colors">
                      {profileData.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-[#0F172A] border border-slate-800 rounded text-[#38BDF8] flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Location</h4>
                    <span className="text-xs font-mono text-white">
                      {profileData.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Social Network</p>
                <div className="flex flex-wrap gap-2">
                  {profileData.socials.map((social) => {
                    if (social.platform === 'Email') return null;
                    return (
                      <a
                        key={social.platform}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-[#0F172A] border border-slate-800 text-slate-400 hover:border-[#38BDF8] hover:text-[#38BDF8] rounded text-[10px] font-bold uppercase tracking-wider transition-all"
                        aria-label={social.platform}
                      >
                         {social.platform}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-xl h-full">
              <form ref={formRef} onSubmit={sendEmail} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="user_name" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      name="user_name" 
                      id="user_name" 
                      required 
                      placeholder="John Doe"
                      className="w-full px-3 py-2 bg-[#0F172A] border border-slate-800 rounded text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="user_email" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      name="user_email" 
                      id="user_email" 
                      required 
                      placeholder="john@example.com"
                      className="w-full px-3 py-2 bg-[#0F172A] border border-slate-800 rounded text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all font-mono"
                    />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Subject</label>
                  <input 
                    type="text" 
                    name="subject" 
                    id="subject" 
                    required 
                    placeholder="Project Inquiry"
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-800 rounded text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all font-mono"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Message</label>
                  <textarea 
                    name="message" 
                    id="message" 
                    rows={6} 
                    required 
                    placeholder="Tell me about your project..."
                    className="w-full px-3 py-2 bg-[#0F172A] border border-slate-800 rounded text-sm text-white placeholder-slate-600 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8] transition-all font-mono resize-none"
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-3 bg-[#2563EB] text-white rounded font-bold uppercase tracking-wider text-[10px] hover:bg-[#1D4ED8] transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={14} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

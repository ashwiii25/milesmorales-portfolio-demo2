import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GlitchText } from '../components/GlitchText';
import { ComicPanel } from '../components/ComicPanel';
import { GlitchOverlay } from '../components/GlitchOverlay';
import { WebPattern, ActionWord } from '../components/ComicDecor';
import { RandomActionWords } from '../components/RandomActionWords';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const ContactOption = ({ icon, label, desc, link, color, hoverText = "group-hover:text-white" }: any) => (
  <motion.a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`interactive group flex items-center p-6 border-4 border-white bg-spider-dark text-white transition-colors duration-300 ${color} ${hoverText} shadow-[4px_4px_0_rgba(255,255,255,1)] hover:shadow-[8px_8px_0_rgba(255,255,255,1)]`}
  >
    <div className="mr-6 transform group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div>
      <h3 className="font-comic text-2xl uppercase transition-colors">{label}</h3>
      <p className="font-display opacity-80 uppercase text-sm tracking-wider transition-colors">{desc}</p>
    </div>
  </motion.a>
);

export const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'shooting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('shooting');
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-spider-black relative overflow-hidden">
      <WebPattern className="w-[150vw] md:w-[100vw] h-[150vw] md:h-[100vw] -bottom-1/4 -right-1/4 opacity-[0.03] -rotate-12 text-neon-purple" />
      <ActionWord word="ZAP!" className="top-[15%] left-[5%] rotate-12 opacity-[0.03] text-white" />
      <RandomActionWords />
      
       {/* Background particles/web strands simulation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/50 h-[1px] transform origin-left"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 300 + 100}px`,
              rotate: `${Math.random() * 360}deg`,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: Math.random() * 2 + 2, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-[30]">
        <h2 className="relative inline-block text-6xl md:text-8xl font-comic text-white mb-12 transform skew-x-[-5deg] text-center drop-shadow-[5px_5px_0_#FF003C] w-full">
          <GlitchOverlay />
          <span className="relative z-10 block">Send a <GlitchText text="Transmission" className="text-electric-blue" /></span>
        </h2>

        <ComicPanel borderColor="border-electric-blue" shadowColor="shadow-neon-purple" className="relative overflow-visible">
          {formState === 'success' ? (
            <div className="h-64 flex flex-col items-center justify-center text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                type="spring"
                className="text-6xl mb-4 font-comic"
              >
                WEB SHOOT!
              </motion.div>
              <p className="font-display uppercase text-xl text-electric-blue">Message transmitted across universes.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col space-y-8 p-4">
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  className="w-full bg-transparent border-b-4 border-white pb-2 font-display text-xl text-white outline-none focus:border-transparent transition-colors peer"
                  placeholder="Your Identifier (Name)"
                />
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-neon-red transition-all duration-300 peer-focus:w-full" />
              </div>
              
              <div className="relative group">
                <input 
                  type="email" 
                  required
                  className="w-full bg-transparent border-b-4 border-white pb-2 font-display text-xl text-white outline-none focus:border-transparent transition-colors peer"
                  placeholder="Frequency (Email)"
                />
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-electric-blue transition-all duration-300 peer-focus:w-full" />
              </div>

              <div className="relative group">
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-transparent border-b-4 border-white pb-2 font-display text-xl text-white outline-none focus:border-transparent transition-colors peer resize-none"
                  placeholder="Encoded Message..."
                />
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-neon-yellow transition-all duration-300 peer-focus:w-full" />
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="interactive bg-neon-red text-white py-4 font-comic text-3xl tracking-widest uppercase border-4 border-white relative overflow-hidden group"
              >
                <span className="relative z-10 group-hover:hidden">Transmit</span>
                <span className="relative z-10 hidden group-hover:block"><GlitchText text="Transmit" /></span>
                <div className="absolute inset-0 bg-electric-blue transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
              </motion.button>
            </form>
          )}
        </ComicPanel>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 relative z-10 w-full max-w-4xl mx-auto">
          <ContactOption 
            icon={<Github size={40} />} 
            label="GitHub" 
            desc="Dimensional Repositories" 
            link="https://github.com" 
            color="hover:bg-electric-blue" 
            hoverText="group-hover:text-spider-black"
          />
          <ContactOption 
            icon={<Linkedin size={40} />} 
            label="LinkedIn" 
            desc="Professional Network" 
            link="https://linkedin.com" 
            color="hover:bg-neon-red" 
          />
          <ContactOption 
            icon={<Twitter size={40} />} 
            label="Twitter" 
            desc="Global Frequency" 
            link="https://twitter.com" 
            color="hover:bg-neon-purple" 
          />
          <ContactOption 
            icon={<Mail size={40} />} 
            label="Email" 
            desc="Direct Transmission" 
            link="mailto:hello@example.com" 
            color="hover:bg-neon-yellow" 
            hoverText="group-hover:text-spider-black"
          />
        </div>
      </div>
    </section>
  );
};

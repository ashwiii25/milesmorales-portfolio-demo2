import React from 'react';
import { motion } from 'motion/react';
import { GlitchText } from '../components/GlitchText';
import { GlitchOverlay } from '../components/GlitchOverlay';
import { ComicDots, ActionWord, SpideySense } from '../components/ComicDecor';
import { RandomActionWords } from '../components/RandomActionWords';

const clients = [
  'AVID CREATIONS', 'MULTIVERSE UI', 'WEB SLINGER CO',
  'DAILY BUGLE', 'STARK INDUSTRIES', 'OSCORP'
];

export const Clients = () => {
  return (
    <section className="py-24 bg-electric-blue relative overflow-hidden text-spider-black">
      <ComicDots className="inset-0" color="rgba(0,0,0,0.05)" />
      <ActionWord word="BAM!" className="bottom-[5%] right-[5%] -rotate-6 opacity-[0.05] text-black" />
      <SpideySense className="w-48 h-48 bottom-[10%] left-[5%] opacity-[0.05] -rotate-12 text-neon-purple" />
      <RandomActionWords />
      
      <div className="absolute inset-0 halftone-bg opacity-20 mix-blend-multiply" />
      <div className="absolute inset-x-0 top-0 h-1 bg-spider-black" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-spider-black" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-[30] w-full">
        <h3 className="relative inline-block font-display font-bold text-xl uppercase mb-8 border-b-2 border-spider-black pb-4">
          <GlitchOverlay />
          <span className="relative z-10">Allies & Factions</span>
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16">
          {clients.map((client, i) => (
            <motion.div 
              key={client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.1, skewX: -10 }}
              className="flex items-center justify-center p-6 border-4 border-spider-black hover:bg-spider-black hover:text-white transition-colors duration-200 interactive group cursor-pointer"
            >
              <span className="font-comic text-2xl md:text-3xl uppercase text-center group-hover:hidden">
                {client}
              </span>
              <span className="font-comic text-2xl md:text-3xl uppercase text-center hidden group-hover:block">
                <GlitchText text={client} className="text-neon-red" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

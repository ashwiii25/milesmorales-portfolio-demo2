import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GlitchText } from '../components/GlitchText';
import { GlitchOverlay } from '../components/GlitchOverlay';
import { ActionWord, WebPattern } from '../components/ComicDecor';
import { RandomActionWords } from '../components/RandomActionWords';
import { motion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: 'E-Commerce Multiverse', type: 'Frontend / WebGL', color: 'bg-neon-red' },
  { id: 2, title: 'Quantum Dashboard', type: 'React / D3.js', color: 'bg-electric-blue' },
  { id: 3, title: 'Spider-Society Portal', type: 'Next.js / GSAP', color: 'bg-neon-purple' },
  { id: 4, title: 'Alchemax Corp Site', type: 'Three.js / Tailwind', color: 'bg-neon-yellow', textColor: 'text-spider-black' },
  { id: 5, title: 'Miles Tracker App', type: 'React Native / Redux', color: 'bg-neon-green' },
  { id: 6, title: 'Gwen\'s Band Site', type: 'Vue.js / Tailwind', color: 'bg-neon-red' },
  { id: 7, title: 'Prowler Security System', type: 'Node.js / Express', color: 'bg-neon-purple' },
  { id: 8, title: 'OSCORP Neural Net', type: 'Python / React', color: 'bg-electric-blue' },
];

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const totalScroll = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: `+=${totalScroll}`,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="h-screen w-full bg-spider-dark overflow-hidden relative">
      <ActionWord word="SPLAT!" className="top-[10%] right-[10%] rotate-12 opacity-[0.03] text-white" />
      <WebPattern className="w-[120vw] md:w-[100vw] h-[120vw] md:h-[100vw] -top-1/4 -left-1/4 opacity-[0.04] rotate-45 text-neon-yellow" />
      <RandomActionWords />
      
      <div className="absolute top-10 left-10 z-[30]">
        <h2 className="relative inline-block text-5xl md:text-7xl font-comic text-white drop-shadow-[4px_4px_0_#6C00FF]">
          <GlitchOverlay />
          <span className="relative z-10">Archived <GlitchText text="Missions" className="text-electric-blue" /></span>
        </h2>
      </div>

      <div 
        ref={scrollContainerRef}
        className="flex h-full w-max items-center pt-32 px-[10vw] relative z-[30]"
      >
        {projects.map((proj, index) => (
          <div key={proj.id} className="w-[80vw] md:w-[60vw] lg:w-[40vw] h-[60vh] shrink-0 mx-8 md:mx-16 flex items-center justify-center relative group interactive">
            <motion.div 
              whileHover={{ rotate: Math.random() * 6 - 3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full h-full border-8 border-white ${proj.color} flex flex-col justify-between p-8 relative overflow-hidden comic-shadow-small`}
            >
              <div className="absolute inset-0 halftone-bg opacity-30 mix-blend-multiply" />
              
              {/* Project "Image" placeholder - CSS noise/pattern */}
              <div className="absolute inset-x-4 top-4 bottom-32 border-4 border-spider-black bg-white/10 backdrop-blur-sm overflow-hidden flex items-center justify-center">
                <div className="text-spider-black/20 font-comic text-6xl rotate-[-20deg]">TOP SECRET</div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 bg-white p-4 border-4 border-spider-black flex justify-between items-end">
                <div>
                  <div className="font-display font-bold text-xs uppercase mb-1">{proj.type}</div>
                  <h3 className="font-comic text-3xl leading-none text-spider-black uppercase">{proj.title}</h3>
                </div>
                <div className="font-display font-bold text-lg bg-spider-black text-white w-10 h-10 flex items-center justify-center rounded-full">
                  #{proj.id}
                </div>
              </div>

              {/* Glitch Overlay on Hover */}
              <div className="absolute inset-0 bg-neon-red/0 group-hover:bg-neon-red/20 transition-colors duration-200 pointer-events-none mix-blend-overlay" />
            </motion.div>
          </div>
        ))}
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 z-0 pointer-events-none skew-y-[-2deg]" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 z-0 pointer-events-none skew-y-[2deg]" />
    </section>
  );
};

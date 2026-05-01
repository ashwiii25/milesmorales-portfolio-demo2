import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GlitchText } from '../components/GlitchText';
import { GlitchOverlay } from '../components/GlitchOverlay';
import { WebPattern, ActionWord, SpideySense, ComicDots } from '../components/ComicDecor';
import { RandomActionWords } from '../components/RandomActionWords';
import { motion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Mouse Parallax
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        layersRef.current.forEach((layer, i) => {
          gsap.to(layer, {
            x: xPos * (i + 1),
            y: yPos * (i + 1),
            duration: 1,
            ease: 'power2.out',
          });
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      // Scroll Parallax
      gsap.to(titleRef.current, {
        y: 200,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative z-30 w-full h-screen bg-spider-black flex items-center justify-center pt-20"
    >
      <div className="absolute inset-0 halftone-bg overflow-hidden" />
      <ComicDots className="inset-0 overflow-hidden" color="rgba(255,255,255,0.08)" />
      
      {/* Background Graphic Patterns */}
      <div 
        ref={el => { if (el) layersRef.current[0] = el; }}
        className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none"
      >
        <div className="w-[80vw] h-[80vw] border-[1px] border-electric-blue rounded-full absolute" />
        <div className="w-[60vw] h-[60vw] border-[1px] border-neon-red rounded-full absolute border-dashed" />
        <div className="w-[40vw] h-[40vw] border-[2px] border-neon-purple rounded-full absolute" />
      </div>

      <div ref={el => { if (el) layersRef.current[1] = el; }} className="absolute inset-0 pointer-events-none">
        <WebPattern className="w-[120vw] h-[120vw] md:w-[80vw] md:h-[80vw] -top-1/4 -right-1/4 opacity-10 rotate-12 text-white" />
        <SpideySense className="w-64 h-64 top-[20%] left-[10%] opacity-15 -rotate-12 text-neon-red" />
        <SpideySense className="w-40 h-40 bottom-[30%] right-[15%] opacity-10 rotate-45 text-electric-blue" />
        <ActionWord word="THWIP!" className="text-[8rem] md:text-[15rem] -bottom-10 md:bottom-20 left-10 md:left-20 -rotate-12 opacity-10 text-electric-blue" />
        <ActionWord word="ZAP!" className="text-[6rem] md:text-[10rem] top-[15%] right-[20%] rotate-12 opacity-10 text-neon-yellow" />
      </div>

      {/* Glitch Overlay Layers */}
      <GlitchOverlay />
      <RandomActionWords />

      {/* Miles Morales Mask Background */}
      <div className="absolute bottom-0 translate-y-[5%] md:translate-y-[5%] inset-x-0 z-20 pointer-events-none opacity-[0.25] flex justify-center items-end">
        <img 
          src="/miles-morales-mask-sticker.png" 
          alt="Mask Background" 
          className="w-[70vw] md:w-[45vw] lg:w-[35vw] max-w-[500px] h-auto object-contain" 
        />
      </div>

      <div ref={titleRef} className="relative z-30 text-center px-4 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.9, skewX: 10 }}
          animate={{ opacity: 1, y: 0, scale: 1, skewX: -8 }}
          transition={{ duration: 1, delay: 3.5, type: 'spring' }} // delay after loader
          className="bg-neon-yellow text-spider-black px-10 py-4 mb-10 text-xl md:text-3xl inline-block transform skew-x-[-8deg] border-4 border-white comic-shadow-small font-display uppercase tracking-widest font-bold interactive"
        >
          Creative Developer
        </motion.div>
        
        <h1 className="text-[16vw] md:text-[12vw] lg:text-[13vw] leading-[0.8] font-comic uppercase flex flex-col transform skew-x-[-5deg] relative z-20">
          <span className="text-white drop-shadow-[4px_4px_0_#FF003C]">Welcome to</span>
          <GlitchText text="My Multiverse" className="text-transparent comic-stroke" />
        </h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="mt-20 flex space-x-6"
        >
          <a href="#projects" className="interactive comic-panel bg-neon-red text-white px-12 py-6 font-display uppercase font-bold text-2xl md:text-3xl hover:bg-electric-blue hover:text-spider-black transition-colors skew-text block">
            Explore Work
          </a>
        </motion.div>
      </div>

      {/* Spider Webs Decoration */}
      <div className="absolute bottom-0 left-0 w-64 h-64 border-t-2 border-r-2 border-white/10 rounded-tr-[100%] pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 border-b-2 border-l-2 border-neon-red/20 rounded-bl-[100%] pointer-events-none" />
    </section>
  );
};

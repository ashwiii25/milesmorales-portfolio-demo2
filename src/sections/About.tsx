import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ComicPanel } from '../components/ComicPanel';
import { GlitchText } from '../components/GlitchText';
import { GlitchOverlay } from '../components/GlitchOverlay';
import { ComicDots, WebPattern, SpideySense } from '../components/ComicDecor';
import { RandomActionWords } from '../components/RandomActionWords';

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, 
        { x: -100, opacity: 0, scale: 2 },
        { 
          x: 0, opacity: 1, scale: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 md:px-12 bg-spider-black relative z-20 overflow-hidden">
      <ComicDots className="inset-0" />
      <WebPattern className="w-[150vw] md:w-[60vw] h-[150vw] md:h-[60vw] -bottom-20 md:-bottom-40 -left-10 md:-left-20 opacity-[0.03] -rotate-45 text-neon-red" />
      <SpideySense className="w-48 md:w-80 h-48 md:h-80 top-10 right-10 md:top-20 md:right-20 opacity-[0.04] rotate-12 text-electric-blue" />
      <RandomActionWords />
      
      <div className="max-w-7xl mx-auto relative z-30">
        <h2 ref={titleRef} className="relative inline-block text-6xl md:text-8xl font-comic uppercase mb-16 transform -skew-x-6 text-white drop-shadow-[4px_4px_0_#00E5FF]">
          <GlitchOverlay />
          <span className="relative z-10">Origin <GlitchText text="Story" className="text-neon-red" /></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <ComicPanel className="md:col-span-8 overflow-hidden group" shadowColor="shadow-neon-yellow">
            <div className="absolute top-0 right-0 bg-white text-spider-black font-display font-bold px-4 py-1 text-sm border-b-4 border-l-4 border-spider-black z-20 transform rotate-[-5deg] origin-top-right">
              EARTH-199999
            </div>
            
            <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
              <div className="bg-white text-spider-black rounded-[50%] p-6 w-full max-w-sm ml-auto border-4 border-spider-black shadow-[4px_4px_0_#0A0A0A] relative before:content-[''] before:absolute before:-bottom-4 before:right-12 before:border-[16px] before:border-transparent before:border-t-white before:-rotate-12 after:content-[''] after:absolute after:-bottom-[20px] after:right-[43px] after:border-[20px] after:border-transparent after:border-t-spider-black after:-rotate-12 after:-z-10">
                <p className="font-sans font-bold text-lg leading-snug">
                  "I was bitten by a radioactive compiler, and now I shoot code into production..."
                </p>
              </div>

              <div className="text-lg text-white/50 font-sans italic my-8">
                * * * MEANWHILE IN THE DEVELOPER CONSOLE * * *
              </div>

              <div>
                <h3 className="font-display font-bold text-3xl mb-4 text-electric-blue uppercase tracking-wide">Developer Profile</h3>
                <p className="font-sans text-lg text-gray-200 leading-relaxed">
                  Specializing in interactive frontend experiences, WebGL, and high-performance React applications. 
                  My goal isn't just to build websites, but to construct digital multiverses that users can explore.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-neon-purple rounded-full mix-blend-screen filter blur-[60px] group-hover:bg-electric-blue transition-colors duration-1000" />
          </ComicPanel>

          <div className="md:col-span-4 flex flex-col gap-8">
            <ComicPanel delay={0.2} shadowColor="shadow-electric-blue" className="flex-1 flex flex-col justify-center">
              <h4 className="font-comic text-4xl text-white mb-2">Abilities</h4>
              <ul className="font-sans space-y-3 mt-4">
                {[
                  { name: 'React / Next.js', level: '99%' },
                  { name: 'WebGL / Three.js', level: '85%' },
                  { name: 'Animation (GSAP)', level: '95%' },
                  { name: 'Tailwind CSS', level: '90%' },
                ].map((skill, i) => (
                  <li key={i}>
                    <div className="flex justify-between font-display text-sm uppercase mb-1">
                      <span>{skill.name}</span>
                      <span className="text-neon-yellow">{skill.level}</span>
                    </div>
                    <div className="w-full h-3 bg-spider-black border-2 border-white overflow-hidden">
                      <div className="h-full bg-neon-red pattern-lines" style={{ width: skill.level }} />
                    </div>
                  </li>
                ))}
              </ul>
            </ComicPanel>

            <ComicPanel delay={0.4} shadowColor="shadow-neon-purple" borderColor="border-neon-yellow" className="bg-spider-black">
              <h4 className="font-comic text-4xl text-neon-yellow mb-2 text-center">Contact HQ</h4>
              <p className="font-display text-center my-4 uppercase text-sm">Need a hero for your next project?</p>
              <a href="#contact" className="block text-center w-full bg-white text-spider-black font-display font-bold py-3 uppercase border-2 border-spider-black hover:bg-neon-red hover:text-white transition-colors interactive">
                Send Signal -&gt;
              </a>
            </ComicPanel>
          </div>
        </div>
      </div>
    </section>
  );
};

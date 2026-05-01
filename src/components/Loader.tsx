import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { GlitchText } from './GlitchText';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader = ({ onComplete }: LoaderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!svgRef.current) return;
      const paths = gsap.utils.toArray('.spider-draw');
      
      // Calculate and set dash array for drawing
      paths.forEach((p: any) => {
        const length = p.getTotalLength();
        gsap.set(p, {
          strokeDasharray: length + 10,
          strokeDashoffset: length + 10,
          fillOpacity: 0
        });
      });

      gsap.set('.splatters circle', { scale: 0, opacity: 0, transformOrigin: 'center' });

      const tl = gsap.timeline({
        onComplete: onComplete,
      });

      tl.to(textContainerRef.current, {
        opacity: 1,
        duration: 0.5,
      })
      // Spray draw effect
      .to('.spider-draw', {
        strokeDashoffset: 0,
        duration: 1.5,
        ease: 'power4.inOut',
        stagger: 0.1,
      })
      // Fill the body and head
      .to('.spider-fill', {
        fillOpacity: 1,
        duration: 0.5,
        ease: 'rough({ template: power2.out, strength: 1, points: 20, taper: none, randomize: true, clamp: false })',
      }, "-=0.8")
      // Pop the splatters
      .to('.splatters circle', {
        scale: () => Math.random() * 1.5 + 0.5,
        opacity: () => Math.random() * 0.8 + 0.2,
        duration: 0.3,
        stagger: {
          each: 0.05,
          from: 'random'
        },
        ease: 'back.out(3)'
      }, "-=1.2")
      // Quick camera shake mimicking spray impact
      .to(svgRef.current, {
        x: 'random(-5, 5)',
        y: 'random(-5, 5)',
        duration: 0.05,
        repeat: 10,
        yoyo: true,
      }, "-=1.5")
      // Portal transition out
      .to(textContainerRef.current, {
        scale: 1.1,
        duration: 0.5,
        ease: 'power2.inOut',
      }, "+=0.5")
      .to(portalRef.current, {
        scale: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.inOut',
      }, '+=0.1')
      .to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        display: 'none',
      }, '-=0.5');

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[5000] flex items-center justify-center bg-spider-black overflow-hidden"
    >
      <div className="absolute inset-0 halftone-bg opacity-30" />
      
      <div 
        ref={portalRef}
        className="absolute w-16 h-16 rounded-full bg-electric-blue filter blur-[20px] opacity-80"
        style={{ transform: 'scale(0)' }}
      />
      
      <div ref={textContainerRef} className="relative z-10 opacity-0 flex flex-col items-center">
        {/* Animated Spray Paint Spider */}
        <svg 
          ref={svgRef}
          width="200" 
          height="200" 
          viewBox="0 0 200 200" 
          className="mb-8 text-neon-red drop-shadow-[0_0_15px_rgba(255,0,60,0.8)]"
        >
          <defs>
            <filter id="spray-paint" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" result="displaced" />
              <feGaussianBlur in="displaced" stdDeviation="0.8" result="blurred" />
              <feMerge>
                <feMergeNode in="blurred" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          <g stroke="currentColor" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" filter="url(#spray-paint)">
            {/* Head */}
            <path className="spider-draw spider-fill" d="M 100 40 C 115 40, 115 55, 100 55 C 85 55, 85 40, 100 40 Z" />
            
            {/* Body */}
            <path className="spider-draw spider-fill" d="M 100 65 L 115 80 L 108 140 L 92 140 L 85 80 Z" />
            
            {/* Left Legs */}
            <path className="spider-draw" d="M 90 75 L 40 30 L 20 40" />
            <path className="spider-draw" d="M 88 95 L 30 80 L 10 110" />
            <path className="spider-draw" d="M 91 115 L 40 145 L 25 180" />
            <path className="spider-draw" d="M 96 130 L 70 170 L 65 190" />
            
            {/* Right Legs */}
            <path className="spider-draw" d="M 110 75 L 160 30 L 180 40" />
            <path className="spider-draw" d="M 112 95 L 170 80 L 190 110" />
            <path className="spider-draw" d="M 109 115 L 160 145 L 175 180" />
            <path className="spider-draw" d="M 104 130 L 130 170 L 135 190" />
          </g>

          {/* Splatters */}
          <g className="splatters" fill="currentColor" filter="url(#spray-paint)">
            <circle cx="140" cy="50" r="3" />
            <circle cx="40" cy="20" r="2" />
            <circle cx="20" cy="80" r="1.5" />
            <circle cx="170" cy="140" r="4" />
            <circle cx="50" cy="170" r="2.5" />
            <circle cx="130" cy="180" r="1.5" />
            <circle cx="80" cy="30" r="3" />
            <circle cx="120" cy="25" r="2" />
            <circle cx="10" cy="150" r="1" />
            <circle cx="180" cy="60" r="2" />
            <circle cx="190" cy="170" r="2.5" />
            <circle cx="25" cy="190" r="1.5" />
          </g>
        </svg>

        <GlitchText text="SPRAYING MULTIVERSE..." className="text-4xl text-white font-bold" as="h1" />
      </div>
      
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 px-4 py-2 md:px-5 md:py-2 border-[3px] border-neon-red bg-black/80 -rotate-2 md:rotate-2 drop-shadow-[4px_4px_0_#FF003C] z-[60]">
        <p className="font-comic text-white text-xs md:text-sm uppercase tracking-wider text-center flex items-center justify-center gap-2">
          <span className="text-neon-yellow text-base md:text-lg animate-pulse">⚠️</span>
          <span>Flash Warning</span>
          <span className="text-neon-yellow text-base md:text-lg animate-pulse">⚠️</span>
        </p>
      </div>
    </div>
  );
};

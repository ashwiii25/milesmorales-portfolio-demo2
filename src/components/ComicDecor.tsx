import React from 'react';

export const WebPattern = ({ className = "" }: { className?: string }) => (
  <svg className={`absolute text-white pointer-events-none ${className}`} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M10,10 L190,190 M100,10 L100,190 M190,10 L10,190 M10,100 L190,100" stroke="currentColor" strokeWidth="1"/>
    <path d="M55,55 Q100,40 145,55 Q160,100 145,145 Q100,160 55,145 Q40,100 55,55" fill="none" stroke="currentColor" strokeWidth="1"/>
    <path d="M32,32 Q100,10 168,32 Q190,100 168,168 Q100,190 32,168 Q10,100 32,32" fill="none" stroke="currentColor" strokeWidth="1"/>
    <path d="M10,10 Q100,-20 190,10 Q220,100 190,190 Q100,220 10,190 Q-20,100 10,10" fill="none" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

export const SpideySense = ({ className = "" }: { className?: string }) => (
  <svg className={`absolute text-white pointer-events-none ${className}`} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M40,60 Q45,35 60,15" />
    <path d="M50,70 Q60,40 80,20" />
    <path d="M30,50 Q35,30 45,10" />
    <path d="M25,75 Q30,55 50,30" />
  </svg>
);

export const ActionWord = ({ word, className = "" }: { word: string, className?: string }) => (
  <div className={`absolute pointer-events-none font-comic uppercase font-bold select-none ${className}`} 
       style={{ WebkitTextStroke: '2px currentColor', color: 'transparent', lineHeight: 1 }}>
    {word}
  </div>
);

export const ComicDots = ({ className = "", color = "rgba(255,255,255,0.03)" }: { className?: string, color?: string }) => (
  <div className={`absolute pointer-events-none overflow-hidden ${className}`} style={{
    backgroundImage: `radial-gradient(${color} 2px, transparent 2px)`,
    backgroundSize: '24px 24px',
  }} />
);

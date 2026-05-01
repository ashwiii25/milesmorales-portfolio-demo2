import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [clicks, setClicks] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, input, textarea, .interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY };
      setClicks((prev) => [...prev, newClick]);
      setTimeout(() => {
        setClicks((prev) => prev.filter((c) => c.id !== newClick.id));
      }, 600);
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Click Ripples */}
      <AnimatePresence>
        {clicks.map((click) => (
          <motion.div
            key={click.id}
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-neon-red pointer-events-none z-[9998]"
            style={{ x: click.x - 16, y: click.y - 16 }}
          />
        ))}
      </AnimatePresence>

      {/* Spider Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] mix-blend-difference text-white"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          scale: isClicked ? 0.8 : isHovering ? 1.3 : 1,
          rotate: isClicked ? -35 : isHovering ? -10 : -25,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      >
        <svg width="24" height="24" viewBox="0 0 100 100" className="drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]">
          {/* Head & Body */}
          <path fill="currentColor" d="M50 35 C60 35, 60 45, 50 45 C40 45, 40 35, 50 35 Z" />
          <path fill="currentColor" d="M50 50 L60 60 L55 85 L45 85 L40 60 Z" />
          {/* Left Legs */}
          <path stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" d="M45 55 L25 35 M43 60 L20 60 M45 65 L25 80 M48 70 L35 95" />
          {/* Right Legs */}
          <path stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" d="M55 55 L75 35 M57 60 L80 60 M55 65 L75 80 M52 70 L65 95" />
        </svg>
      </motion.div>
    </>
  );
};

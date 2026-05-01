import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const WORDS = ['zip!', 'zap!', 'zoom!', 'bam!', 'pow!', 'thwip!', 'splat!'];
const COLORS = ['text-neon-red', 'text-electric-blue', 'text-neon-yellow', 'text-neon-purple', 'text-white'];

interface ActionWordData {
  id: number;
  word: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

export const RandomActionWords = ({ className = "" }: { className?: string }) => {
  const [words, setWords] = useState<ActionWordData[]>([]);

  const spawnWord = useCallback(() => {
    const id = Date.now() + Math.random();
    const newWord: ActionWordData = {
      id,
      word: WORDS[Math.floor(Math.random() * WORDS.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      x: Math.random() * 80 + 10, // 10% to 90%
      y: Math.random() * 80 + 10, // 10% to 90%
      rotation: Math.random() * 60 - 30, // -30 to 30 deg
      scale: Math.random() * 0.3 + 0.7, // 0.7 to 1.0
    };

    setWords(prev => [...prev.slice(-4), newWord]); // Keep max 5 concurrently to avoid clutter

    // Remove after 1.5s to 2.5s
    setTimeout(() => {
      setWords(prev => prev.filter(w => w.id !== id));
    }, 1500 + Math.random() * 1000);
  }, []);

  useEffect(() => {
    let timeoutId: number;
    const spawnLoop = () => {
      if (Math.random() > 0.3) { // 70% chance to spawn on loop to make it less predictable
        spawnWord();
      }
      timeoutId = window.setTimeout(spawnLoop, Math.random() * 2000 + 1000); // check roughly every 1s-3s
    };
    timeoutId = window.setTimeout(spawnLoop, 1000);
    return () => clearTimeout(timeoutId);
  }, [spawnWord]);

  return (
    <div className={`absolute inset-0 pointer-events-none z-[22] overflow-hidden ${className}`}>
      <AnimatePresence>
        {words.map(w => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, scale: 0.5, rotate: w.rotation - 20 }}
            animate={{ opacity: 1, scale: w.scale, rotate: w.rotation }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(4px)' }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`absolute font-comic font-bold uppercase text-2xl md:text-4xl ${w.color}`}
            style={{
              left: `${w.x}%`,
              top: `${w.y}%`,
              WebkitTextStroke: '2px #050505',
              textShadow: '3px 3px 0px #050505',
            }}
          >
            {w.word}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

import React from 'react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

interface ComicPanelProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  shadowColor?: string;
  delay?: number;
}

export const ComicPanel = ({ 
  children, 
  className, 
  borderColor = 'border-white', 
  shadowColor = 'shadow-neon-red',
  delay = 0
}: ComicPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: Math.random() * 4 - 2 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, type: 'spring' }}
      className={cn(
        'border-4 bg-spider-dark p-6 transition-transform hover:-translate-y-2 hover:-translate-x-2',
        borderColor,
        className
      )}
      style={{ boxShadow: `8px 8px 0px var(--color-${shadowColor.replace('shadow-', '')})` }}
    >
      <div className="absolute inset-0 halftone-bg pointer-events-none opacity-20" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

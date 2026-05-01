import React from 'react';
import { cn } from '@/src/lib/utils';

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: React.ElementType;
}

export const GlitchText = ({ text, className, as: Component = 'span' }: GlitchTextProps) => {
  return (
    <Component className={cn('glitch-text font-comic uppercase tracking-wider', className)} data-text={text}>
      {text}
    </Component>
  );
};

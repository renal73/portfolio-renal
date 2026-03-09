import { useState, useEffect, useRef, useCallback } from 'react';
import { useInView } from 'framer-motion';

interface ScrambleTextProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  triggerOnView?: boolean;
}

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export function ScrambleText({
  children,
  className = '',
  delay = 0,
  duration = 2,
  triggerOnView = true,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(children);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scramble = useCallback(() => {
    const text = children;
    const length = text.length;
    const iterations = duration * 30;
    let frame = 0;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            const progress = frame / iterations;
            const charProgress = index / length;
            
            if (progress > charProgress + 0.3) {
              return char;
            }
            
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      frame++;

      if (frame >= iterations) {
        clearInterval(interval);
        setDisplayText(text);
      }
    }, 1000 / 30);

    return () => clearInterval(interval);
  }, [children, duration]);

  useEffect(() => {
    if (triggerOnView) {
      if (isInView && !hasAnimated) {
        setHasAnimated(true);
        const timeout = setTimeout(() => {
          scramble();
        }, delay * 1000);
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        scramble();
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, hasAnimated, scramble, delay, triggerOnView]);

  return (
    <span ref={ref} className={`font-mono ${className}`}>
      {displayText}
    </span>
  );
}

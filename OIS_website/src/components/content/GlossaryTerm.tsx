import { useState, useRef, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GlossaryTermProps {
  term: string;
  explanation: string;
  children?: ReactNode;
}

export const GlossaryTerm = ({ term, explanation, children }: GlossaryTermProps) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<'top' | 'bottom'>('top');
  const [horizontalAlign, setHorizontalAlign] = useState<'center' | 'left' | 'right'>('center');
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const tooltipWidth = 288; // w-72 = 18rem = 288px
      const padding = 16;

      // Vertical position
      setPosition(rect.top < 120 ? 'bottom' : 'top');

      // Horizontal position - prevent overflow
      const spaceLeft = rect.left + rect.width / 2;
      const spaceRight = window.innerWidth - (rect.left + rect.width / 2);

      if (spaceLeft < tooltipWidth / 2 + padding) {
        setHorizontalAlign('left');
      } else if (spaceRight < tooltipWidth / 2 + padding) {
        setHorizontalAlign('right');
      } else {
        setHorizontalAlign('center');
      }
    }
  }, [open]);

  // Close on outside click (mobile)
  useEffect(() => {
    if (!open) return;
    const handler = (e: Event) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target as Node) &&
        tooltipRef.current && !tooltipRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', handler);
    return () => document.removeEventListener('pointerdown', handler);
  }, [open]);

  const getHorizontalClasses = () => {
    switch (horizontalAlign) {
      case 'left':
        return 'left-0';
      case 'right':
        return 'right-0';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  };

  const getArrowClasses = () => {
    const base = 'absolute w-2.5 h-2.5 rotate-45 bg-card border-border';
    const verticalPos = position === 'top' ? 'bottom-[-6px] border-r border-b' : 'top-[-6px] border-l border-t';
    
    switch (horizontalAlign) {
      case 'left':
        return `${base} left-4 ${verticalPos}`;
      case 'right':
        return `${base} right-4 ${verticalPos}`;
      default:
        return `${base} left-1/2 -translate-x-1/2 ${verticalPos}`;
    }
  };

  return (
    <span className="relative inline">
      <span
        ref={triggerRef}
        role="button"
        tabIndex={0}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => e.key === 'Enter' && setOpen((v) => !v)}
        className="border-b border-dotted border-muted-foreground/50 cursor-help transition-colors hover:border-primary hover:text-primary"
        aria-describedby={`glossary-${term}`}
      >
        {children ?? term}
      </span>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={tooltipRef}
            id={`glossary-${term}`}
            role="tooltip"
            initial={{ opacity: 0, y: position === 'top' ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: position === 'top' ? 4 : -4 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 w-64 sm:w-72 px-4 py-3 rounded-lg bg-card border border-border shadow-lg text-sm text-foreground leading-relaxed ${
              position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
            } ${getHorizontalClasses()}`}
          >
            <span className="font-semibold text-primary block mb-1">{term}</span>
            <span className="text-muted-foreground">{explanation}</span>
            {/* Arrow */}
            <span className={getArrowClasses()} />
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};

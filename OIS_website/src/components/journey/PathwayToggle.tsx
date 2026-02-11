import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Pathway, PathwayInfo } from '@/data/journeyData';

interface PathwayToggleProps {
  pathways: PathwayInfo[];
  activePathway: 'russian' | 'ib';
  onPathwayChange: (pathway: 'russian' | 'ib') => void;
}

export const PathwayToggle = ({ 
  pathways, 
  activePathway, 
  onPathwayChange 
}: PathwayToggleProps) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-sm text-muted-foreground">Choose your pathway</p>
      <div className="relative flex rounded-full bg-secondary p-1 border border-border">
        {/* Sliding background indicator */}
        <motion.div
          className="absolute inset-y-1 rounded-full bg-primary"
          initial={false}
          animate={{
            x: activePathway === 'russian' ? 0 : '100%',
            width: 'calc(50% - 4px)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          style={{ left: 4 }}
        />
        
        {pathways.map((pathway) => {
          const isActive = activePathway === pathway.id;
          return (
            <button
              key={pathway.id}
              onClick={() => onPathwayChange(pathway.id as 'russian' | 'ib')}
              className={cn(
                'relative z-10 px-4 py-2 md:px-6 md:py-2.5 rounded-full text-sm font-medium',
                'transition-colors duration-200 min-w-[120px] md:min-w-[160px]',
                'touch-manipulation',
                isActive 
                  ? 'text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
              aria-pressed={isActive}
            >
              {pathway.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

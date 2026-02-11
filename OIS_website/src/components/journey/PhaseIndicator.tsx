import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { PhaseInfo, Phase } from '@/data/journeyData';

interface PhaseIndicatorProps {
  phases: PhaseInfo[];
  activePhase: Phase;
  onPhaseClick: (phase: Phase) => void;
}

const phaseColors: Record<Phase, { active: string; inactive: string }> = {
  early: {
    active: 'bg-journey-early text-white',
    inactive: 'text-journey-early hover:bg-journey-early-light',
  },
  primary: {
    active: 'bg-journey-primary text-white',
    inactive: 'text-journey-primary hover:bg-journey-primary-light',
  },
  high: {
    active: 'bg-journey-high text-white',
    inactive: 'text-journey-high hover:bg-journey-high-light',
  },
};

export const PhaseIndicator = ({
  phases,
  activePhase,
  onPhaseClick,
}: PhaseIndicatorProps) => {
  return (
    <div className="flex justify-center gap-1 md:gap-3">
      {phases.map((phase, index) => {
        const isActive = phase.id === activePhase;
        const colors = phaseColors[phase.id];

        return (
          <motion.button
            key={phase.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onPhaseClick(phase.id)}
            className={cn(
              'flex flex-col items-center px-3 py-1.5 md:px-4 md:py-2 rounded-lg transition-all duration-300',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'touch-manipulation min-w-[80px] md:min-w-[100px]',
              isActive ? colors.active : colors.inactive
            )}
          >
            <span className="text-xs md:text-sm font-semibold whitespace-nowrap">{phase.name}</span>
            <span className={cn(
              'text-[10px] md:text-xs',
              isActive ? 'opacity-80' : 'opacity-60'
            )}>
              {phase.ageRange}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};

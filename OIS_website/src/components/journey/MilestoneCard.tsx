import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Milestone, Phase } from '@/data/journeyData';
import { ChevronDown, Check, Quote, BookOpen, Eye, Heart } from 'lucide-react';

interface MilestoneCardProps {
  milestone: Milestone;
  index: number;
  isLast: boolean;
  isBranchingPoint: boolean;
}

const phaseStyles: Record<Phase, { 
  dot: string; 
  badge: string;
  accent: string;
  light: string;
  connector: string;
}> = {
  early: {
    dot: 'bg-journey-early border-journey-early',
    badge: 'bg-journey-early-light text-journey-early',
    accent: 'text-journey-early',
    light: 'bg-journey-early-light',
    connector: 'from-journey-early',
  },
  primary: {
    dot: 'bg-journey-primary border-journey-primary',
    badge: 'bg-journey-primary-light text-journey-primary',
    accent: 'text-journey-primary',
    light: 'bg-journey-primary-light',
    connector: 'from-journey-primary',
  },
  high: {
    dot: 'bg-journey-high border-journey-high',
    badge: 'bg-journey-high-light text-journey-high',
    accent: 'text-journey-high',
    light: 'bg-journey-high-light',
    connector: 'from-journey-high',
  },
};

const phaseNames: Record<Phase, string> = {
  early: 'Early Years',
  primary: 'Primary Years',
  high: 'High School',
};

export const MilestoneCard = ({ 
  milestone, 
  index, 
  isLast,
  isBranchingPoint 
}: MilestoneCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const styles = phaseStyles[milestone.phase];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="relative flex gap-4 md:gap-6"
    >
      {/* Timeline connector */}
      <div className="relative flex flex-col items-center">
        {/* Vertical line above dot */}
        {index > 0 && (
          <div 
            className="w-0.5 h-4 bg-gradient-to-b from-muted-foreground/20 to-current"
            style={{ color: `hsl(var(--journey-${milestone.phase}))` }}
          />
        )}
        
        {/* Main dot */}
        <motion.div
          className={cn(
            'relative z-10 w-4 h-4 rounded-full border-2 bg-background',
            'transition-all duration-300',
            styles.dot
          )}
          whileHover={{ scale: 1.2 }}
        >
          {/* Pulse effect for branching point */}
          {isBranchingPoint && (
            <motion.div
              className="absolute inset-0 rounded-full bg-accent"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: 'easeOut'
              }}
            />
          )}
        </motion.div>
        
        {/* Vertical line below dot */}
        {!isLast && (
          <div 
            className="w-0.5 flex-1 min-h-[60px] bg-gradient-to-b to-muted-foreground/20"
            style={{ 
              background: `linear-gradient(to bottom, hsl(var(--journey-${milestone.phase})), hsl(var(--muted-foreground) / 0.2))` 
            }}
          />
        )}
      </div>

      {/* Card content */}
      <div className="flex-1 pb-6">
        <motion.div 
          className={cn(
            'rounded-xl border border-border bg-card p-4 md:p-5',
            'shadow-soft transition-all duration-300',
            'cursor-pointer'
          )}
          onClick={() => setIsExpanded(!isExpanded)}
          whileHover={{ 
            y: -3, 
            boxShadow: 'var(--shadow-medium)',
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.995 }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className={cn(
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
                  styles.badge
                )}>
                  Age {milestone.age}
                </span>
                {milestone.pathway !== 'unified' && (
                  <span className="text-xs text-muted-foreground">
                    {milestone.pathway === 'russian' ? 'Russian Section' : 'IB Programme'}
                  </span>
                )}
              </div>
              
              <h3 className="font-serif text-lg md:text-xl font-semibold text-foreground">
                {milestone.title}
              </h3>
              <p className={cn('text-sm font-medium', styles.accent)}>
                {milestone.subtitle}
              </p>
            </div>
            
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="shrink-0 mt-1"
            >
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            </motion.div>
          </div>

          {/* Collapsed preview */}
          {!isExpanded && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {milestone.description}
            </p>
          )}

          {/* Expanded content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="text-sm text-muted-foreground mb-4">
                  {milestone.description}
                </p>

                <div className="grid gap-4">
                  {/* Learning Focus */}
                  <div className={cn('rounded-lg p-4', styles.light)}>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className={cn('w-4 h-4', styles.accent)} />
                      <h4 className="font-semibold text-sm text-foreground">Learning Focus</h4>
                    </div>
                    <ul className="space-y-2">
                      {milestone.learningFocus.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                          <Check className={cn('w-3 h-3 mt-0.5 shrink-0', styles.accent)} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Parent Observations */}
                  <div className="rounded-lg p-4 bg-secondary">
                    <div className="flex items-center gap-2 mb-3">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <h4 className="font-semibold text-sm text-foreground">What Parents Observe</h4>
                    </div>
                    <ul className="space-y-2">
                      {milestone.parentObservations.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-foreground/80">
                          <div className="w-1 h-1 rounded-full bg-muted-foreground mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Support Approach */}
                  <div className="flex items-start gap-2 p-3 rounded-lg border border-border bg-background">
                    <Heart className={cn('w-4 h-4 mt-0.5 shrink-0', styles.accent)} />
                    <div>
                      <h4 className="font-semibold text-xs text-foreground mb-1">Our Support</h4>
                      <p className="text-xs text-muted-foreground">
                        {milestone.supportApproach}
                      </p>
                    </div>
                  </div>

                  {/* Testimonial */}
                  {milestone.testimonial && (
                    <div className={cn('relative p-4 rounded-lg', styles.light)}>
                      <Quote className={cn('absolute top-2 left-2 w-6 h-6 opacity-20', styles.accent)} />
                      <blockquote className="pl-4">
                        <p className="text-xs text-foreground italic mb-2">
                          "{milestone.testimonial.quote}"
                        </p>
                        <footer>
                          <span className="font-semibold text-xs text-foreground">
                            {milestone.testimonial.author}
                          </span>
                          <span className="text-xs text-muted-foreground block">
                            {milestone.testimonial.role}
                          </span>
                        </footer>
                      </blockquote>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Branching point indicator */}
        {isBranchingPoint && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 p-3 rounded-lg bg-accent/10 border border-accent/20"
          >
            <p className="text-xs text-accent font-medium text-center">
              ↓ Pathways diverge — choose Russian Section or IB Programme ↓
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

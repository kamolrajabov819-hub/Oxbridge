import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  phases, 
  pathways, 
  getMilestonesForPathway, 
  BRANCHING_INDEX,
  type Phase 
} from '@/data/journeyData';
import { MilestoneCard } from './MilestoneCard';
import { PathwayToggle } from './PathwayToggle';
import { PhaseIndicator } from './PhaseIndicator';
import { FadeIn } from '@/components/animations/FadeIn';

export const GrowthJourney = () => {
  const [activePathway, setActivePathway] = useState<'russian' | 'ib'>('ib');
  const [activePhase, setActivePhase] = useState<Phase>('early');
  
  const milestones = getMilestonesForPathway(activePathway);

  const handlePhaseClick = (phase: Phase) => {
    setActivePhase(phase);
    // Scroll to the first milestone of that phase
    const firstMilestoneOfPhase = milestones.findIndex(m => m.phase === phase);
    if (firstMilestoneOfPhase >= 0) {
      const element = document.getElementById(`milestone-${firstMilestoneOfPhase}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handlePathwayChange = (pathway: 'russian' | 'ib') => {
    setActivePathway(pathway);
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container max-w-3xl mx-auto px-4">
        {/* Header */}
        <FadeIn className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            The Growth Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            From curious toddlers to confident graduates — explore how we nurture 
            every stage of your child's development.
          </p>

          {/* Pathway Toggle */}
          <PathwayToggle
            pathways={pathways}
            activePathway={activePathway}
            onPathwayChange={handlePathwayChange}
          />
        </FadeIn>

        {/* Phase Quick Nav - Sticky on mobile */}
        <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm py-3 -mx-4 px-4 md:static md:bg-transparent md:backdrop-blur-none md:py-0 mb-6">
          <PhaseIndicator 
            phases={phases} 
            activePhase={activePhase}
            onPhaseClick={handlePhaseClick}
          />
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePathway}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-0"
            >
              {milestones.map((milestone, index) => (
                <div key={milestone.id} id={`milestone-${index}`}>
                  <MilestoneCard
                    milestone={milestone}
                    index={index}
                    isLast={index === milestones.length - 1}
                    isBranchingPoint={index === BRANCHING_INDEX - 1}
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Journey End */}
        <FadeIn delay={0.3}>
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="text-center mt-8 p-6 rounded-xl bg-gradient-to-br from-journey-high-light to-secondary border border-border shadow-soft hover:shadow-medium transition-shadow duration-300"
          >
            <h3 className="font-serif text-xl md:text-2xl font-semibold text-foreground mb-2">
              Ready for Any Future
            </h3>
            <p className="text-muted-foreground text-sm md:text-base">
              Both pathways lead to the Oxbridge dual diploma — preparing students for 
              universities worldwide with confidence, curiosity, and character.
            </p>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
};

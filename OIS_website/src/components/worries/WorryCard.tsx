import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Heart, ArrowRight } from 'lucide-react';
import type { ParentWorry } from '@/data/parentWorries';
import { cn } from '@/lib/utils';

interface WorryCardProps {
  worry: ParentWorry;
  index: number;
}

export const WorryCard = ({ worry, index }: WorryCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={cn(
        "group rounded-xl border border-border bg-card overflow-hidden",
        "transition-shadow duration-300",
        isExpanded ? "shadow-elevated" : "shadow-soft hover:shadow-medium"
      )}
    >
      {/* Collapsed Header - Always Visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left p-6 md:p-8 flex items-start gap-4"
        aria-expanded={isExpanded}
      >
        {/* Empathy Icon */}
        <div className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
          "bg-accent/10 text-accent transition-colors duration-300",
          isExpanded && "bg-accent text-accent-foreground"
        )}>
          <Heart className="w-5 h-5" />
        </div>

        {/* Worry Text */}
        <div className="flex-1 min-w-0">
          <h3 className="font-serif text-lg md:text-xl text-foreground leading-snug pr-8">
            {worry.worry}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {worry.subtext}
          </p>
        </div>

        {/* Expand Indicator */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
              {/* Divider */}
              <div className="h-px bg-border mb-6" />

              {/* Reassurance Statement */}
              <p className="text-foreground leading-relaxed mb-6">
                {worry.reassurance}
              </p>

              {/* Concrete Details */}
              <ul className="space-y-3 mb-6">
                {worry.details.map((detail, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {detail}
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* Optional CTA */}
              {worry.cta && (
                <motion.a
                  href={worry.cta.action}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className={cn(
                    "inline-flex items-center gap-2 text-sm font-medium",
                    "text-primary hover:text-primary/80 transition-colors",
                    "group/link"
                  )}
                >
                  {worry.cta.text}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </motion.a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

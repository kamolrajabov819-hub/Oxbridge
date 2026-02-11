import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { ArrowRight } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface SectionCTAProps {
  title: string;
  description?: string;
  primaryAction: {
    label: string;
    href: string;
    icon?: LucideIcon;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  variant?: 'default' | 'accent' | 'subtle';
}

export const SectionCTA = ({ 
  title, 
  description, 
  primaryAction, 
  secondaryAction,
  variant = 'default' 
}: SectionCTAProps) => {
  const variants = {
    default: {
      bg: 'bg-card border border-border',
      titleColor: 'text-foreground',
      descColor: 'text-muted-foreground',
      primaryBtn: 'bg-primary text-primary-foreground hover:bg-primary/90',
      secondaryBtn: 'text-primary hover:text-primary/80',
    },
    accent: {
      bg: 'bg-accent/10 border border-accent/20',
      titleColor: 'text-foreground',
      descColor: 'text-muted-foreground',
      primaryBtn: 'bg-accent text-accent-foreground hover:bg-accent/90',
      secondaryBtn: 'text-accent hover:text-accent/80',
    },
    subtle: {
      bg: 'bg-muted/50',
      titleColor: 'text-foreground',
      descColor: 'text-muted-foreground',
      primaryBtn: 'bg-foreground text-background hover:bg-foreground/90',
      secondaryBtn: 'text-foreground hover:text-foreground/80',
    },
  };

  const config = variants[variant];
  const PrimaryIcon = primaryAction.icon || ArrowRight;

  return (
    <FadeIn>
      <div className={`${config.bg} rounded-xl p-6 md:p-8 my-12`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex-1">
            <h3 className={`font-serif text-xl md:text-2xl ${config.titleColor} mb-2`}>
              {title}
            </h3>
            {description && (
              <p className={`${config.descColor} leading-relaxed`}>
                {description}
              </p>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 md:flex-shrink-0">
            <motion.a
              href={primaryAction.href}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${config.primaryBtn}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {primaryAction.label}
              <PrimaryIcon className="w-4 h-4" />
            </motion.a>
            
            {secondaryAction && (
              <motion.a
                href={secondaryAction.href}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 font-medium transition-colors ${config.secondaryBtn}`}
                whileHover={{ x: 2 }}
              >
                {secondaryAction.label}
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

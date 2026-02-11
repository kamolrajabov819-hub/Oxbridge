import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Quote, Lightbulb, Info, Star } from 'lucide-react';

interface CalloutBoxProps {
  variant?: 'quote' | 'highlight' | 'info' | 'featured';
  children: ReactNode;
  attribution?: string;
  title?: string;
}

export const CalloutBox = ({ 
  variant = 'info', 
  children, 
  attribution,
  title 
}: CalloutBoxProps) => {
  const variants = {
    quote: {
      bg: 'bg-secondary',
      border: 'border-l-4 border-accent',
      icon: Quote,
      iconColor: 'text-accent',
    },
    highlight: {
      bg: 'bg-journey-primary-light',
      border: 'border-l-4 border-journey-primary',
      icon: Lightbulb,
      iconColor: 'text-journey-primary',
    },
    info: {
      bg: 'bg-pathway-ib-light',
      border: 'border-l-4 border-pathway-ib',
      icon: Info,
      iconColor: 'text-pathway-ib',
    },
    featured: {
      bg: 'bg-primary/5',
      border: 'border border-primary/20 rounded-xl',
      icon: Star,
      iconColor: 'text-primary',
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <FadeIn>
      <motion.aside
        whileHover={{ scale: 1.005 }}
        transition={{ duration: 0.2 }}
        className={`${config.bg} ${config.border} p-6 md:p-8 my-8`}
      >
        <div className="flex gap-4">
          <Icon className={`w-6 h-6 ${config.iconColor} flex-shrink-0 mt-1`} />
          <div className="flex-1">
            {title && (
              <h4 className="font-serif text-lg text-foreground mb-2">
                {title}
              </h4>
            )}
            <div className="text-foreground/80 leading-relaxed">
              {children}
            </div>
            {attribution && (
              <p className="mt-4 text-sm text-muted-foreground font-medium">
                — {attribution}
              </p>
            )}
          </div>
        </div>
      </motion.aside>
    </FadeIn>
  );
};

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Heart, Target, Compass } from 'lucide-react';

interface PhilosophySectionProps {
  variant: 'early' | 'primary' | 'high';
  competeMeaning: string;
  developmentalFocus: {
    title: string;
    description: string;
  }[];
  quote?: {
    text: string;
    attribution: string;
  };
}

export const PhilosophySection = ({
  variant,
  competeMeaning,
  developmentalFocus,
  quote,
}: PhilosophySectionProps) => {
  const variantStyles = {
    early: {
      accent: 'text-journey-early',
      bg: 'bg-journey-early-light',
      border: 'border-journey-early/20',
    },
    primary: {
      accent: 'text-journey-primary',
      bg: 'bg-journey-primary-light',
      border: 'border-journey-primary/20',
    },
    high: {
      accent: 'text-journey-high',
      bg: 'bg-journey-high-light',
      border: 'border-journey-high/20',
    },
  };

  const styles = variantStyles[variant];
  const icons = [Heart, Target, Compass];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-12">
            <span className={`text-sm font-medium ${styles.accent} uppercase tracking-wider`}>
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-2 mb-4">
              What "Compete With Yourself" Means Here
            </h2>
          </div>
        </FadeIn>

        {/* Main Philosophy Statement */}
        <FadeIn delay={0.1}>
          <div className={`${styles.bg} ${styles.border} border rounded-2xl p-8 md:p-10 mb-12`}>
            <p className="text-lg md:text-xl text-foreground leading-relaxed text-center max-w-3xl mx-auto">
              {competeMeaning}
            </p>
          </div>
        </FadeIn>

        {/* Developmental Focus Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {developmentalFocus.map((focus, index) => {
            const Icon = icons[index % icons.length];
            return (
              <FadeIn key={focus.title} delay={0.2 + index * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-background rounded-xl p-6 shadow-soft border border-border"
                >
                  <div className={`w-12 h-12 rounded-full ${styles.bg} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${styles.accent}`} />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-2">{focus.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{focus.description}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>

        {/* Quote */}
        {quote && (
          <FadeIn delay={0.5}>
            <blockquote className="text-center max-w-2xl mx-auto">
              <p className="font-serif text-xl md:text-2xl text-foreground italic mb-4">
                "{quote.text}"
              </p>
              <cite className="text-muted-foreground not-italic">— {quote.attribution}</cite>
            </blockquote>
          </FadeIn>
        )}
      </div>
    </section>
  );
};

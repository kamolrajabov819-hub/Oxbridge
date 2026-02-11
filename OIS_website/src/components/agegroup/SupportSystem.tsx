import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { LucideIcon } from 'lucide-react';

interface SupportItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface SupportSystemProps {
  title: string;
  subtitle?: string;
  items: SupportItem[];
  variant: 'early' | 'primary' | 'high';
}

export const SupportSystem = ({ title, subtitle, items, variant }: SupportSystemProps) => {
  const variantStyles = {
    early: {
      accent: 'text-journey-early',
      iconBg: 'bg-journey-early-light',
    },
    primary: {
      accent: 'text-journey-primary',
      iconBg: 'bg-journey-primary-light',
    },
    high: {
      accent: 'text-journey-high',
      iconBg: 'bg-journey-high-light',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1}>
              <motion.div
                className="bg-card rounded-xl p-6 h-full border border-border hover:shadow-medium transition-shadow duration-300"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className={`w-14 h-14 ${styles.iconBg} rounded-xl flex items-center justify-center mb-5`}>
                  <item.icon className={`w-7 h-7 ${styles.accent}`} />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

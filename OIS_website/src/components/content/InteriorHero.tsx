import { motion } from 'framer-motion';
import { BreadcrumbTrail } from './BreadcrumbTrail';

interface InteriorHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href: string }[];
  backgroundVariant?: 'primary' | 'warm' | 'cool';
}

export const InteriorHero = ({ 
  title, 
  subtitle, 
  breadcrumb,
  backgroundVariant = 'primary' 
}: InteriorHeroProps) => {
  const bgClasses = {
    primary: 'bg-primary',
    warm: 'bg-gradient-to-br from-journey-early to-journey-primary',
    cool: 'bg-gradient-to-br from-pathway-ib to-primary',
  };

  return (
    <section className={`relative py-16 md:py-24 ${bgClasses[backgroundVariant]} overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container max-w-5xl mx-auto px-4 relative z-10">
        {breadcrumb && breadcrumb.length > 0 && (
          <BreadcrumbTrail items={breadcrumb} variant="light" className="mb-6" />
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground leading-tight mb-4"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

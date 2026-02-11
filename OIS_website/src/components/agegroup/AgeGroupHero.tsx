import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { BreadcrumbTrail } from '@/components/content/BreadcrumbTrail';

interface AgeGroupHeroProps {
  ageRange: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  variant: 'early' | 'primary' | 'high';
  breadcrumb?: { label: string; href: string }[];
}

export const AgeGroupHero = ({
  ageRange,
  title,
  subtitle,
  description,
  image,
  variant,
  breadcrumb,
}: AgeGroupHeroProps) => {
  const variantStyles = {
    early: {
      gradient: 'from-journey-early/95 via-journey-early/70 to-transparent',
      badge: 'bg-journey-early-light text-journey-early',
    },
    primary: {
      gradient: 'from-journey-primary/95 via-journey-primary/70 to-transparent',
      badge: 'bg-journey-primary-light text-journey-primary',
    },
    high: {
      gradient: 'from-journey-high/95 via-journey-high/70 to-transparent',
      badge: 'bg-journey-high-light text-journey-high',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${styles.gradient}`} />

      {/* Content */}
      <div className="container max-w-6xl mx-auto px-4 relative z-10 py-20">
        {breadcrumb && breadcrumb.length > 0 && (
          <BreadcrumbTrail items={breadcrumb} variant="light" className="mb-6" />
        )}
        <FadeIn className="max-w-2xl">
          {/* Age Badge */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6 ${styles.badge}`}
          >
            Ages {ageRange}
          </motion.span>

          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-3">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-white/90 font-serif mb-6">
            {subtitle}
          </p>

          {/* Description */}
          <p className="text-lg text-white/80 leading-relaxed max-w-xl">
            {description}
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

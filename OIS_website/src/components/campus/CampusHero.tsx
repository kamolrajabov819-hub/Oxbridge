import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { BreadcrumbTrail } from '@/components/content/BreadcrumbTrail';

interface CampusHeroProps {
  name: string;
  tagline: string;
  location: string;
  image: string;
  variant: 'warm' | 'cool';
  breadcrumb?: { label: string; href: string }[];
}

export const CampusHero = ({ name, tagline, location, image, variant, breadcrumb }: CampusHeroProps) => {
  const gradientOverlay = variant === 'warm'
    ? 'from-journey-early/90 via-journey-early/60 to-transparent'
    : 'from-primary/90 via-primary/60 to-transparent';

  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={image}
          alt={`${name} campus`}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r ${gradientOverlay}`} />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container max-w-6xl mx-auto px-4">
          {breadcrumb && breadcrumb.length > 0 && (
            <BreadcrumbTrail items={breadcrumb} variant="light" className="mb-6" />
          )}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl"
          >
            {/* Location Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6"
            >
              <MapPin className="w-4 h-4" />
              {location}
            </motion.div>

            {/* Campus Name */}
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4">
              {name}
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              {tagline}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Facility {
  name: string;
  description: string;
  image: string;
}

interface FacilitiesPreviewProps {
  variant: 'early' | 'primary' | 'high';
  facilities: Facility[];
  campusLink: string;
  campusName: string;
}

export const FacilitiesPreview = ({
  variant,
  facilities,
  campusLink,
  campusName,
}: FacilitiesPreviewProps) => {
  const variantStyles = {
    early: {
      accent: 'text-journey-early',
      bg: 'bg-journey-early',
      hover: 'hover:bg-journey-early/90',
    },
    primary: {
      accent: 'text-journey-primary',
      bg: 'bg-journey-primary',
      hover: 'hover:bg-journey-primary/90',
    },
    high: {
      accent: 'text-journey-high',
      bg: 'bg-journey-high',
      hover: 'hover:bg-journey-high/90',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className={`text-sm font-medium ${styles.accent} uppercase tracking-wider`}>
                Learning Spaces
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-2">
                Facilities for This Age
              </h2>
            </div>
            <Link
              to={campusLink}
              className={`inline-flex items-center gap-2 px-5 py-2.5 ${styles.bg} text-white rounded-lg font-medium ${styles.hover} transition-colors group`}
            >
              Explore {campusName}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <FadeIn key={facility.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group bg-background rounded-xl overflow-hidden shadow-soft border border-border"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-foreground mb-1">{facility.name}</h3>
                  <p className="text-sm text-muted-foreground">{facility.description}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

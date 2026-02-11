import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { AspectRatio } from '@/components/ui/aspect-ratio';

interface Educator {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  credentials?: string;
}

interface FeaturedEducatorsProps {
  title: string;
  subtitle?: string;
  educators: Educator[];
  variant: 'early' | 'primary' | 'high';
}

export const FeaturedEducators = ({ title, subtitle, educators, variant }: FeaturedEducatorsProps) => {
  const variantStyles = {
    early: {
      accent: 'bg-journey-early',
      badge: 'bg-journey-early-light text-journey-early',
    },
    primary: {
      accent: 'bg-journey-primary',
      badge: 'bg-journey-primary-light text-journey-primary',
    },
    high: {
      accent: 'bg-journey-high',
      badge: 'bg-journey-high-light text-journey-high',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className="py-16 md:py-24">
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {educators.map((educator, index) => (
            <FadeIn key={educator.id} delay={index * 0.1}>
              <motion.div
                className="group"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                {/* Image */}
                <div className="relative rounded-xl overflow-hidden mb-5">
                  <AspectRatio ratio={4 / 5}>
                    <img
                      src={educator.image}
                      alt={educator.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </AspectRatio>
                  {/* Accent bar */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 ${styles.accent}`} />
                </div>

                {/* Info */}
                <div>
                  <h3 className="font-serif text-xl text-foreground mb-1">
                    {educator.name}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground mb-3">
                    {educator.role}
                  </p>
                  {educator.credentials && (
                    <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full mb-3 ${styles.badge}`}>
                      {educator.credentials}
                    </span>
                  )}
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {educator.bio}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* View All Link */}
        <FadeIn delay={0.3} className="text-center mt-10">
          <a
            href="/faculty"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            Meet all our educators →
          </a>
        </FadeIn>
      </div>
    </section>
  );
};

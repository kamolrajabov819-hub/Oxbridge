import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Play, Maximize2 } from 'lucide-react';

interface VirtualTourSectionProps {
  title?: string;
  description?: string;
  embedUrl?: string;
  thumbnailImage: string;
  variant: 'warm' | 'cool';
}

export const VirtualTourSection = ({
  title = "Explore Our Campus Virtually",
  description = "Can't visit in person? Take a 360° virtual tour of our facilities from anywhere in the world.",
  embedUrl,
  thumbnailImage,
  variant,
}: VirtualTourSectionProps) => {
  const accentColor = variant === 'warm' ? 'bg-journey-early' : 'bg-pathway-ib';
  const hasEmbed = !!embedUrl;

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <FadeIn>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              {title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {description}
            </p>
            {!hasEmbed && (
              <p className="text-sm text-muted-foreground/70 italic">
                Virtual tour coming soon. In the meantime, book an in-person visit!
              </p>
            )}
          </FadeIn>

          {/* Tour Preview */}
          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              {hasEmbed ? (
                <div className="aspect-video">
                  <iframe
                    src={embedUrl}
                    title="Virtual Campus Tour"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              ) : (
                <motion.div
                  className="relative aspect-video cursor-pointer group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={thumbnailImage}
                    alt="Virtual tour preview"
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className={`w-20 h-20 ${accentColor} rounded-full flex items-center justify-center shadow-lg`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </motion.div>
                  </div>

                  {/* Fullscreen hint */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/80 text-sm">
                    <Maximize2 className="w-4 h-4" />
                    <span>360° Tour</span>
                  </div>
                </motion.div>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { X } from 'lucide-react';

interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  size?: 'normal' | 'wide' | 'tall';
}

interface FacilitiesGalleryProps {
  title: string;
  subtitle?: string;
  facilities: Facility[];
}

export const FacilitiesGallery = ({ title, subtitle, facilities }: FacilitiesGalleryProps) => {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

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

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {facilities.map((facility, index) => (
            <FadeIn
              key={facility.id}
              delay={index * 0.05}
              className={`
                ${facility.size === 'wide' ? 'col-span-2' : ''}
                ${facility.size === 'tall' ? 'row-span-2' : ''}
              `}
            >
              <motion.button
                onClick={() => setSelectedFacility(facility)}
                className="group relative w-full h-full overflow-hidden rounded-xl cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <AspectRatio ratio={facility.size === 'wide' ? 2 : facility.size === 'tall' ? 0.75 : 1}>
                  <img
                    src={facility.image}
                    alt={facility.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Label */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-medium text-lg">
                      {facility.name}
                    </h3>
                  </div>
                </AspectRatio>
              </motion.button>
            </FadeIn>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedFacility && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
              onClick={() => setSelectedFacility(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl w-full bg-card rounded-xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedFacility(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={selectedFacility.image}
                  alt={selectedFacility.name}
                  className="w-full aspect-video object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-foreground mb-2">
                    {selectedFacility.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedFacility.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

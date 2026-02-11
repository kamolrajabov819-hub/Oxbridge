import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { MapPin, Clock, Car, Bus } from 'lucide-react';

interface DirectionItem {
  icon: 'car' | 'bus';
  title: string;
  description: string;
}

interface MapSectionProps {
  address: string;
  hours: string;
  directions: DirectionItem[];
  mapEmbedUrl?: string;
  variant: 'warm' | 'cool';
}

export const MapSection = ({
  address,
  hours,
  directions,
  mapEmbedUrl,
  variant,
}: MapSectionProps) => {
  const accentColor = variant === 'warm' ? 'text-journey-early' : 'text-pathway-ib';
  const accentBg = variant === 'warm' ? 'bg-journey-early-light' : 'bg-pathway-ib-light';

  const icons = {
    car: Car,
    bus: Bus,
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Location & Directions
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <FadeIn>
            <div className="rounded-2xl overflow-hidden shadow-medium h-[400px]">
              {mapEmbedUrl ? (
                <iframe
                  src={mapEmbedUrl}
                  title="Campus Location"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Map loading...</p>
                  </div>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Info Cards */}
          <FadeIn delay={0.1}>
            <div className="space-y-4">
              {/* Address Card */}
              <motion.div
                className={`${accentBg} rounded-xl p-6`}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className={`w-5 h-5 ${accentColor}`} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Address</h3>
                    <p className="text-muted-foreground">{address}</p>
                  </div>
                </div>
              </motion.div>

              {/* Hours Card */}
              <motion.div
                className="bg-card border border-border rounded-xl p-6"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">Office Hours</h3>
                    <p className="text-muted-foreground">{hours}</p>
                  </div>
                </div>
              </motion.div>

              {/* Directions */}
              {directions.map((direction, index) => {
                const Icon = icons[direction.icon];
                return (
                  <motion.div
                    key={index}
                    className="bg-card border border-border rounded-xl p-6"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground mb-1">{direction.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {direction.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

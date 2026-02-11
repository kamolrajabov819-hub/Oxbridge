import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Calendar, Phone } from 'lucide-react';

interface CampusTourCTAProps {
  campusName: string;
  variant: 'warm' | 'cool';
  phoneNumber?: string;
}

export const CampusTourCTA = ({ 
  campusName, 
  variant,
  phoneNumber = '+998 71 234 5678'
}: CampusTourCTAProps) => {
  const bgGradient = variant === 'warm'
    ? 'from-journey-early to-journey-primary'
    : 'from-pathway-ib to-primary';

  return (
    <section className={`py-20 md:py-28 bg-gradient-to-br ${bgGradient} relative overflow-hidden`}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container max-w-4xl mx-auto px-4 relative z-10">
        <FadeIn className="text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4 leading-tight">
            Experience {campusName}<br className="hidden sm:block" /> in Person
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Nothing compares to walking through our halls, meeting our teachers, 
            and feeling the energy of our learning community firsthand.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="/book-tour"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Calendar className="w-5 h-5" />
              Book a Campus Tour
            </motion.a>

            <motion.a
              href={`tel:${phoneNumber.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-medium rounded-xl border border-white/20 hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="w-5 h-5" />
              Call {phoneNumber}
            </motion.a>
          </div>

          <p className="text-white/70 text-sm mt-6">
            Tours available Monday–Friday • Personalized for your family
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

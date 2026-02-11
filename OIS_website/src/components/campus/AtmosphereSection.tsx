import { FadeIn } from '@/components/animations/FadeIn';
import { LucideIcon } from 'lucide-react';

interface AtmosphereFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface AtmosphereSectionProps {
  title: string;
  description: string;
  features: AtmosphereFeature[];
  variant: 'warm' | 'cool';
}

export const AtmosphereSection = ({ 
  title, 
  description, 
  features, 
  variant 
}: AtmosphereSectionProps) => {
  const accentColor = variant === 'warm' ? 'text-journey-early' : 'text-pathway-ib';
  const accentBg = variant === 'warm' ? 'bg-journey-early-light' : 'bg-pathway-ib-light';

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn className="max-w-3xl mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            {title}
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.1}>
              <div className={`${accentBg} rounded-xl p-6 h-full`}>
                <div className={`w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 ${accentColor}`} />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

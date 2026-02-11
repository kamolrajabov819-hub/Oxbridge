import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { Clock, Sun, Coffee, BookOpen, Users, Palette, Apple, Moon } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface ScheduleItem {
  time: string;
  activity: string;
  description: string;
  icon: 'sunrise' | 'coffee' | 'book' | 'users' | 'palette' | 'apple' | 'moon' | 'clock';
}

interface DayInLifeProps {
  variant: 'early' | 'primary' | 'high';
  schedule: ScheduleItem[];
  images: {
    src: string;
    alt: string;
  }[];
}

const iconMap: Record<string, LucideIcon> = {
  sunrise: Sun,
  coffee: Coffee,
  book: BookOpen,
  users: Users,
  palette: Palette,
  apple: Apple,
  moon: Moon,
  clock: Clock,
};

export const DayInLife = ({ variant, schedule, images }: DayInLifeProps) => {
  const variantStyles = {
    early: {
      accent: 'text-journey-early',
      bg: 'bg-journey-early',
      bgLight: 'bg-journey-early-light',
      line: 'bg-journey-early/30',
    },
    primary: {
      accent: 'text-journey-primary',
      bg: 'bg-journey-primary',
      bgLight: 'bg-journey-primary-light',
      line: 'bg-journey-primary/30',
    },
    high: {
      accent: 'text-journey-high',
      bg: 'bg-journey-high',
      bgLight: 'bg-journey-high-light',
      line: 'bg-journey-high/30',
    },
  };

  const styles = variantStyles[variant];

  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <FadeIn>
          <div className="text-center mb-12">
            <span className={`text-sm font-medium ${styles.accent} uppercase tracking-wider`}>
              Daily Rhythm
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-2 mb-4">
              A Day in the Life
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every day is thoughtfully structured to balance learning, creativity, and play.
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className={`absolute left-6 top-0 bottom-0 w-0.5 ${styles.line}`} />

            <div className="space-y-6">
              {schedule.map((item, index) => {
                const Icon = iconMap[item.icon];
                return (
                  <FadeIn key={item.time} delay={index * 0.1}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="relative flex gap-4 pl-14"
                    >
                      {/* Icon node */}
                      <div className={`absolute left-0 w-12 h-12 rounded-full ${styles.bgLight} flex items-center justify-center border-4 border-background shadow-soft`}>
                        <Icon className={`w-5 h-5 ${styles.accent}`} />
                      </div>

                      <div className="flex-1 bg-background rounded-xl p-4 shadow-soft border border-border">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm font-semibold ${styles.accent}`}>{item.time}</span>
                          <span className="text-muted-foreground">•</span>
                          <span className="font-medium text-foreground">{item.activity}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </motion.div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

          {/* Photo Grid */}
          <FadeIn delay={0.3}>
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <motion.div
                  key={image.src}
                  whileHover={{ scale: 1.02 }}
                  className={`relative rounded-xl overflow-hidden shadow-soft ${
                    index === 0 ? 'col-span-2 aspect-video' : 'aspect-square'
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
